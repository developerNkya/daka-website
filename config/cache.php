<?php

return [
    'default' => 'file',
    'stores' => [
        'file' => [
            'driver' => 'file',
            'path' => storage_path('framework/cache/data'),
            'lock_path' => storage_path('framework/cache/data'),
        ],
        'workspace_accounts' => [
            'driver' => 'file',
            'path' => storage_path('app/private/workspace'),
            'lock_path' => storage_path('app/private/workspace'),
        ],
    ],
];
