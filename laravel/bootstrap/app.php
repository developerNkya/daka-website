<?php

use Illuminate\Foundation\Application;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(using: function () {
        require __DIR__.'/../routes/web.php';
    })
    ->create();
