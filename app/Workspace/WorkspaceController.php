<?php

namespace App\Workspace;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

final class WorkspaceController
{
    public function __construct(private WorkspaceRepository $repository, private LocalAccounts $accounts) {}

    public function show(Request $request)
    {
        abort_unless(app()->environment('local'), 404);
        $sampleId = $request->session()->get('workspace_sample', '');
        $sample = $this->repository->findAccount($sampleId);
        $account = $sample ?? $this->accounts->find($request->session()->get('workspace_account', ''));
        $sections = $account ? $this->repository->sectionsFor($sampleId ?: $account['roleId']) : [];
        if ($account && !$sample) {
            // New accounts start empty and never inherit the sample account's records.
            foreach ($sections as &$section) {
                $section['records'] = [];
            }
            unset($section);
        }

        $data = $account
            ? ['account' => $account, 'sections' => $sections, 'sample' => (bool) $sample]
            : [
                'accounts' => app(SampleWorkspaceRepository::class)->previewAccounts(),
                'roles' => LocalAccounts::ROLES,
                'register' => $request->query('mode') === 'register',
                'error' => $request->session()->get('workspace_error'),
            ];
        $data['csrf'] = $request->session()->token();

        $path = storage_path('pages/career-template.html');
        abort_unless(is_file($path), 503, 'Run npm run build to prepare the frontend.');
        $json = json_encode($data, JSON_HEX_TAG | JSON_HEX_AMP | JSON_THROW_ON_ERROR);

        return response(strtr(file_get_contents($path), [
            '<!--app-head-->' => '<title>DaKa Workspace Preview</title>',
            '<!--app-data-->' => '<script id="workspace-data" type="application/json">'.$json.'</script>',
        ]), 200, ['Cache-Control' => 'no-store', 'X-Robots-Tag' => 'noindex, nofollow']);
    }

    public function signIn(Request $request)
    {
        $input = $request->only('email', 'password');
        $validator = Validator::make($input, [
            'email' => ['required', 'email', 'max:254'],
            'password' => ['required', 'string', 'max:72'],
        ]);
        if ($validator->fails() || strlen($input['password']) > 72 || str_contains($input['password'], "\0")) {
            return redirect('/workspace', 303)->with('workspace_error', 'The email or password is incorrect.');
        }

        $account = $this->accounts->authenticate($input['email'], $input['password']);
        if (!$account) {
            return redirect('/workspace', 303)->with('workspace_error', 'The email or password is incorrect.');
        }

        return $this->startSession($request, 'workspace_account', $account['id']);
    }

    public function register(Request $request)
    {
        $validator = Validator::make($request->only('name', 'organisation', 'email', 'password', 'password_confirmation', 'role'), [
            'name' => ['required', 'string', 'max:100'],
            'organisation' => ['nullable', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:254'],
            'password' => ['required', 'string', 'min:12', 'max:72', 'confirmed', function ($field, $value, $fail) {
                if (is_string($value) && strlen($value) > 72) {
                    $fail('Use a shorter password.');
                } elseif (is_string($value) && str_contains($value, "\0")) {
                    $fail('The password contains an unsupported character.');
                }
            }],
            'role' => ['required', Rule::in(array_keys(LocalAccounts::ROLES))],
        ]);
        if ($validator->fails()) {
            return redirect('/workspace?mode=register', 303)->with('workspace_error', $validator->errors()->first());
        }

        $account = $this->accounts->register($validator->validated());
        if (!$account) {
            return redirect('/workspace?mode=register', 303)->with('workspace_error', 'This email already has a local account.');
        }

        return $this->startSession($request, 'workspace_account', $account['id']);
    }

    public function preview(Request $request)
    {
        abort_unless(app()->environment('local'), 404);
        $id = $request->input('account');
        abort_unless(is_string($id) && $this->repository->findAccount($id), 422);
        return $this->startSession($request, 'workspace_sample', $id);
    }

    private function startSession(Request $request, string $key, string $id)
    {
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        $request->session()->put($key, $id);

        return redirect('/workspace', 303);
    }

    public function signOut(Request $request)
    {
        abort_unless(app()->environment('local'), 404);
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/workspace', 303);
    }
}
