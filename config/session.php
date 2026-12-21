<?php

return [
    'driver' => 'file',
    'lifetime' => 120,
    'files' => storage_path('framework/sessions'),
    'cookie' => 'daka_workspace',
    'path' => '/',
    'http_only' => true,
    'same_site' => 'lax',
];
