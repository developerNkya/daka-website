<?php

use Illuminate\Http\Request;

$appPath = dirname(__DIR__);

// A fixed public_html document root can sit beside the private Laravel app.
if (basename(__DIR__) === 'public_html') {
    $appPath .= '/laravel';
}

if (!is_file($appPath.'/vendor/autoload.php') || !is_file($appPath.'/bootstrap/app.php')) {
    http_response_code(503);
    exit('Website temporarily unavailable. Check the Laravel deployment and Composer dependencies.');
}

require $appPath.'/vendor/autoload.php';

(require $appPath.'/bootstrap/app.php')->handleRequest(Request::capture());
