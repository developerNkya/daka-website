<?php

use App\Website;
use Illuminate\Support\Facades\Route;

Route::get('/careers/{slug}', [Website::class, 'career'])->where('slug', '[a-z0-9]+(?:-[a-z0-9]+)*');
Route::get('/sitemap.xml', [Website::class, 'sitemap']);
if (app()->environment('local')) {
    Route::middleware('web')->prefix('workspace')->controller(\App\Workspace\WorkspaceController::class)->group(function () {
        Route::get('/', 'show');
        Route::post('/sign-in', 'signIn')->middleware('throttle:10,1');
        Route::post('/register', 'register')->middleware('throttle:10,1');
        Route::post('/preview', 'preview');
        Route::post('/sign-out', 'signOut');
    });
}
Route::get('/{path?}', [Website::class, 'page'])->where('path', '.*');
