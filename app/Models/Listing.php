<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class Listing extends Model
{
    protected $fillable = ['title', 'description', 'category', 'type', 'location', 'price'];

    public function scopeVisible(Builder $query): void
    {
        $query->where('status', 'published')->whereExists(function ($users) {
            $users->selectRaw('1')->from('users')->whereColumn('users.id', 'listings.user_id')->where('users.status', 'active');
        });
    }
}
