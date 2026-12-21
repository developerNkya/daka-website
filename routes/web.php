<?php

use App\Website;
use Illuminate\Support\Facades\Route;

Route::get('/careers/{slug}', [Website::class, 'career'])->where('slug', '[a-z0-9]+(?:-[a-z0-9]+)*');
Route::get('/sitemap.xml', [Website::class, 'sitemap']);
Route::get('/{path?}', [Website::class, 'page'])->where('path', '.*');
