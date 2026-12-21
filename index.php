<?php

use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Support a full project upload or a public_html beside the private checkout.
$base = is_file(__DIR__.'/bootstrap/app.php')
    ? __DIR__
    : dirname(__DIR__).'/repositories/daka-website';

if (!is_file($base.'/vendor/autoload.php') || !is_file($base.'/bootstrap/app.php')) {
    http_response_code(503);
    exit('Website temporarily unavailable. Check the Laravel application path and Composer dependencies.');
}

if (is_file($maintenance = $base.'/storage/framework/maintenance.php')) {
    require $maintenance;
}

require $base.'/vendor/autoload.php';

$app = require $base.'/bootstrap/app.php';

if ($base !== __DIR__) {
    $app->usePublicPath(__DIR__);
}

$app->handleRequest(Request::capture());
