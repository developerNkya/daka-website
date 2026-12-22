<?php

namespace App;

use Illuminate\Database\QueryException;
use App\Models\Career;
use Illuminate\Http\Response;

final class Website
{
    public function page(?string $path = null): Response
    {
        $path = rtrim($path ?? '', '/');
        $name = match ($path) {
            '' => 'index',
            'admin/login', 'admin/preview' => 'admin',
            default => $path,
        };
        $file = storage_path("pages/{$name}.html");
        $found = preg_match('/^[a-z0-9-]+$/D', $name)
            && !in_array($name, ['404', 'career-template'], true) && is_file($file);

        $html = $this->read($found ? "{$name}.html" : '404.html');
        if ($found) {
            $authMeta = auth()->check() ? '<meta name="daka-auth" content="signed-in">' : '';
            $html = str_replace('</head>', '<meta name="daka-workspace" content="enabled">'.$authMeta.'<meta name="csrf-token" content="'.csrf_token().'"></head>', $html);
        }

        return response($html, $found ? 200 : 404,
            $name === 'admin' ? ['X-Robots-Tag' => 'noindex, nofollow'] : []);
    }

    public function career(string $slug): Response
    {
        if (strlen($slug) > 100) {
            return $this->page('404');
        }
        try {
            $job = Career::visible()->where('slug', $slug)->first()?->publicRecord();
        } catch (QueryException) {
            $job = 'unavailable';
        }

        $status = is_array($job) ? 200 : ($job === null ? 404 : 503);
        $title = e(is_array($job) ? $job['title'].' | DaKa World Careers' : 'Opportunity unavailable | DaKa World');
        $head = "<title data-daka-head>{$title}</title>";
        $head .= is_array($job)
            ? '<meta data-daka-head name="description" content="'.e($job['short_description']).'">'
            : '<meta data-daka-head name="robots" content="noindex, nofollow">';
        $data = json_encode(['initialPath' => "/careers/{$slug}", 'initialCareer' => $job],
            JSON_HEX_TAG | JSON_HEX_AMP | JSON_INVALID_UTF8_SUBSTITUTE | JSON_THROW_ON_ERROR);

        $html = strtr($this->read('career-template.html'), [
            '<!--app-head-->' => $head,
            '<!--app-data-->' => '<script id="daka-data" type="application/json">'.$data.'</script>',
        ]);
        if (auth()->check()) {
            $html = str_replace('</head>', '<meta name="daka-auth" content="signed-in"></head>', $html);
        }
        return response($html, $status, ['Cache-Control' => 'no-store']);
    }

    public function sitemap(): Response
    {
        $xml = $this->read('sitemap.xml');
        $origin = rtrim(config('daka.site_url'), '/');
        try {
            $entries = [];
            if ($origin !== '') {
                for ($offset = 0; ; $offset += 100) {
                    $jobs = Career::visible()->orderBy('id')->offset($offset)->limit(100)->get(['slug'])->toArray();
                    foreach ($jobs as $job) {
                        $url = htmlspecialchars($origin.'/careers/'.rawurlencode($job['slug']), ENT_XML1 | ENT_QUOTES, 'UTF-8');
                        $entries[] = "<url><loc>{$url}</loc></url>";
                    }
                    if (count($jobs) < 100) {
                        break;
                    }
                }
            }
        } catch (QueryException) {
            return response('Sitemap temporarily unavailable.', 503, ['Cache-Control' => 'no-store']);
        }

        return response(str_replace('</urlset>', implode("\n", $entries).'</urlset>', $xml), 200,
            ['Content-Type' => 'application/xml; charset=utf-8']);
    }

    private function read(string $file): string
    {
        $path = storage_path("pages/{$file}");
        abort_unless(is_file($path), 503, 'Run npm run build before serving the website.');

        return file_get_contents($path);
    }
}
