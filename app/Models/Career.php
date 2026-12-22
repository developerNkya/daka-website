<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Career extends Model
{
    protected $fillable = [
        'title', 'slug', 'department', 'location', 'employment_type', 'short_description',
        'description', 'responsibilities', 'qualifications', 'requirements', 'application_url',
        'application_instructions', 'application_deadline', 'status',
    ];

    public function scopeVisible(Builder $query): void
    {
        $query->where('status', 'published')->where('published_at', '<=', now())
            ->where(fn ($q) => $q->whereNull('application_deadline')
                ->orWhere('application_deadline', '>=', now('Africa/Dar_es_Salaam')->toDateString()));
    }

    public function publicRecord(): array
    {
        $record = $this->toArray();
        $record['id'] = (string) $this->id;
        foreach (['responsibilities', 'qualifications', 'requirements', 'application_instructions'] as $field) {
            $record[$field] ??= '';
        }

        return $record;
    }
}
