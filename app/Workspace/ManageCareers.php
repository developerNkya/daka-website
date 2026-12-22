<?php

namespace App\Workspace;

use App\Models\Career;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

final class ManageCareers
{
    public function index()
    {
        return response()->json(Career::visible()->latest('published_at')->orderByDesc('id')
            ->get()->map(fn ($career) => $career->publicRecord()));
    }

    public function show(string $slug)
    {
        return response()->json(Career::visible()->where('slug', $slug)->firstOrFail()->publicRecord());
    }

    public function save(Request $request, ?string $id = null)
    {
        $user = Auth::user();
        abort_unless($user && $user->status === 'active', 401);
        abort_unless($user->role === 'admin', 403);
        $career = $id ? Career::findOrFail($id) : new Career();
        $input = $request->validate([
            'title' => 'required|string|max:160',
            'slug' => ['required', 'string', 'max:100', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', Rule::unique('careers')->ignore($career->id)],
            'department' => 'required|string|max:160', 'location' => 'required|string|max:160',
            'employment_type' => ['required', Rule::in(['Full-time', 'Part-time', 'Contract', 'Internship', 'Temporary', 'Volunteer'])],
            'short_description' => 'required|string|max:400', 'description' => 'required|string|max:12000',
            'responsibilities' => 'nullable|string|max:12000', 'qualifications' => 'nullable|string|max:12000',
            'requirements' => 'nullable|string|max:12000', 'application_instructions' => 'nullable|string|max:12000',
            'application_deadline' => 'nullable|date_format:Y-m-d',
            'application_url' => ['nullable', 'url:https', 'max:2048', function ($attribute, $value, $fail) {
                if ($value && (parse_url($value, PHP_URL_USER) !== null || parse_url($value, PHP_URL_PASS) !== null)) {
                    $fail('Use an HTTPS URL without embedded credentials.');
                }
            }],
            'status' => ['required', Rule::in(['draft', 'published', 'closed', 'archived'])],
        ]);
        if ($input['status'] === 'published' && empty($input['application_url']) && empty($input['application_instructions'])) {
            throw \Illuminate\Validation\ValidationException::withMessages([
                'application_instructions' => 'Add application instructions or an application URL before publishing.',
            ]);
        }
        $career->fill($input);
        if ($career->status === 'published' && !$career->published_at) {
            $career->published_at = now();
        }
        $career->save();

        return response()->json(['message' => 'Career saved. Only published, open vacancies appear publicly.']);
    }
}
