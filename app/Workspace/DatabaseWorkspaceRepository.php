<?php

namespace App\Workspace;

use App\Models\User;
use App\Models\Listing;
use App\Models\Enquiry;

final class DatabaseWorkspaceRepository implements WorkspaceRepository
{
    public function findAccount(string $accountId): ?array
    {
        return User::where('status', 'active')->find($accountId)?->account();
    }

    public function sectionsFor(string $accountId): array
    {
        $user = User::where('status', 'active')->findOrFail($accountId);
        $admin = $user->role === 'admin';
        $listings = Listing::query()->when(!$admin, fn ($q) => $q->where('user_id', $user->id))
            ->latest()->get()->map(fn ($item) => [
                'id' => (string) $item->id, 'title' => $item->title, 'status' => $item->status,
                'description' => $item->description, 'fields' => $item->only(['category', 'type', 'location', 'price', 'review_note']),
                'image' => $item->image_path ? '/'.$item->image_path : null,
            ])->all();
        $enquiries = Enquiry::query()->when(!$admin, fn ($q) => $q->where('sender_id', $user->id))
            ->latest()->get()->map(fn ($item) => [
                'id' => (string) $item->id, 'title' => $item->subject, 'status' => $item->status,
                'description' => $item->message,
                'fields' => $item->only(['name', 'email', 'phone', 'admin_reply', 'replied_at']),
            ])->all();
        $sections = [
            ['id' => $admin ? 'listings' : 'my-listings', 'title' => $admin ? 'Listings' : 'My listings', 'records' => $listings],
            ['id' => 'enquiries', 'title' => 'Enquiries', 'records' => $enquiries],
        ];
        if ($admin) {
            $sections[] = ['id' => 'careers', 'title' => 'Careers', 'records' =>
                \App\Models\Career::latest()->get()->map(fn ($career) => [
                    'id' => (string) $career->id, 'title' => $career->title,
                    'description' => $career->description, 'status' => $career->status,
                    'fields' => $career->only(['slug', 'department', 'location', 'employment_type', 'short_description',
                        'responsibilities', 'qualifications', 'requirements', 'application_url', 'application_instructions', 'application_deadline']),
                ])->all()];
            $sections[] = ['id' => 'accounts', 'title' => 'Accounts', 'records' =>
                User::latest()->get()->map(fn ($item) => [
                    'id' => (string) $item->id, 'title' => $item->name, 'status' => $item->status,
                    'description' => $item->email, 'fields' => ['role' => $item->role, 'organisation' => $item->organisation],
                ])->all()];
        }

        return $sections;
    }
}
