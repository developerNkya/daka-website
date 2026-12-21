<?php

use Illuminate\Foundation\Application;

return Application::configure(basePath: dirname(__DIR__))
    ->withBindings([
        App\Workspace\WorkspaceRepository::class => App\Workspace\SampleWorkspaceRepository::class,
    ])
    ->withRouting(using: function () {
        require __DIR__.'/../routes/web.php';
    })
    ->withMiddleware()
    ->withExceptions()
    ->create();
