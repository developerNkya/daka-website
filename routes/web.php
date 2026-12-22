<?php

use App\Website;
use App\Workspace\WorkspaceController;
use App\Workspace\ManageWorkspace;
use Illuminate\Support\Facades\Route;

Route::middleware('web')->group(function () {
    Route::prefix('workspace')->controller(WorkspaceController::class)->group(function () {
        Route::get('/', 'show');
        Route::post('/sign-in', 'signIn')->middleware('throttle:10,1');
        Route::post('/register', 'register')->middleware('throttle:10,1');
        Route::post('/sign-out', 'signOut');
    });
    Route::prefix('workspace')->controller(ManageWorkspace::class)->middleware('throttle:60,1')->group(function () {
        Route::post('/profile', 'profile');
        Route::post('/listings/{id?}', 'listing')->whereNumber('id');
        Route::post('/close-listing/{id}', 'closeListing')->whereNumber('id');
        Route::post('/review/{id}', 'review')->whereNumber('id');
        Route::post('/reply/{id}', 'reply')->whereNumber('id');
        Route::post('/account/{id}', 'account')->whereNumber('id');
    });
    Route::get('/api/careers', [\App\Workspace\ManageCareers::class, 'index']);
    Route::get('/api/careers/{slug}', [\App\Workspace\ManageCareers::class, 'show'])->where('slug', '[a-z0-9]+(?:-[a-z0-9]+)*');
    Route::post('/workspace/careers/{id?}', [\App\Workspace\ManageCareers::class, 'save'])->whereNumber('id')->middleware('throttle:60,1');
    Route::get('/api/listings', [ManageWorkspace::class, 'publicListings']);
    Route::post('/api/enquiries', [ManageWorkspace::class, 'enquiry'])->middleware('throttle:5,1');
    Route::redirect('/admin', '/workspace');
    Route::redirect('/admin/login', '/workspace');
    Route::redirect('/admin/preview', '/workspace');
    Route::get('/careers/{slug}', [Website::class, 'career'])->where('slug', '[a-z0-9]+(?:-[a-z0-9]+)*');
    Route::get('/sitemap.xml', [Website::class, 'sitemap']);
    Route::get('/{path?}', [Website::class, 'page'])->where('path', '.*');
});
