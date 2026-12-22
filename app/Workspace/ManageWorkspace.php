<?php

namespace App\Workspace;

use App\Models\User;
use App\Models\Listing;
use App\Models\Enquiry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

final class ManageWorkspace
{
    private function user(Request $request): User
    {
        $user = Auth::user();
        abort_unless($user && $user->status === 'active', 401, 'Please sign in.');

        return $user;
    }

    private function admin(Request $request): User
    {
        $user = $this->user($request);
        abort_unless($user->role === 'admin', 403);

        return $user;
    }

    public function profile(Request $request)
    {
        $user = $this->user($request);
        $user->update($request->validate([
            'name' => 'required|string|max:100', 'organisation' => 'nullable|string|max:120',
        ]));

        return response()->json(['message' => 'Profile saved.']);
    }

    public function listing(Request $request, ?string $id = null)
    {
        $user = $this->user($request);
        $listing = $id ? Listing::findOrFail($id) : new Listing();
        abort_if($id && $listing->user_id !== $user->id, 403);
        $values = $request->validate([
            'title' => 'required|string|max:160',
            'description' => 'required|string|max:4000',
            'category' => ['required', Rule::in(['property', 'livestock', 'fashion', 'home', 'electronics', 'transport', 'services', 'other'])],
            'type' => ['required', Rule::in(['sale', 'rent', 'wanted', 'service'])],
            'location' => 'required|string|max:160',
            'price' => 'nullable|numeric|min:0|max:9999999999.99',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);
        unset($values['image']);
        $listing->fill($values);
        $listing->user_id = $user->id;
        $listing->status = 'pending';
        $listing->review_note = null;
        $listing->published_at = null;
        $newImage = null;
        $previousImage = $listing->image_path;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $directory = public_path('uploads/listings');
            if (!is_dir($directory)) {
                mkdir($directory, 0755, true);
            }
            $name = bin2hex(random_bytes(16)).'.'.$file->extension();
            $file->move($directory, $name);
            $newImage = $directory.'/'.$name;
            $listing->image_path = 'uploads/listings/'.$name;
        }
        try {
            $listing->save();
        } catch (\Throwable $error) {
            if ($newImage && is_file($newImage)) {
                unlink($newImage);
            }
            throw $error;
        }
        if ($newImage && $previousImage && preg_match('~^uploads/listings/[a-f0-9]+\.(jpg|jpeg|png|webp)$~', $previousImage)
            && is_file(public_path($previousImage))) {
            unlink(public_path($previousImage));
        }

        return response()->json(['message' => 'Listing saved for admin review.']);
    }

    public function closeListing(Request $request, string $id)
    {
        $user = $this->user($request);
        $listing = Listing::findOrFail($id);
        abort_unless($listing->user_id === $user->id, 403);
        $listing->status = 'closed';
        $listing->published_at = null;
        $listing->save();

        return response()->json(['message' => 'Listing closed and removed from public results.']);
    }

    public function review(Request $request, string $id)
    {
        $this->admin($request);
        $input = $request->validate([
            'status' => ['required', Rule::in(['published', 'rejected', 'closed'])],
            'review_note' => 'nullable|string|max:1000',
        ]);
        $listing = Listing::findOrFail($id);
        $listing->status = $input['status'];
        $listing->review_note = $input['review_note'] ?? null;
        $listing->published_at = $input['status'] === 'published' ? now() : null;
        $listing->save();

        return response()->json(['message' => 'Listing review saved.']);
    }

    public function enquiry(Request $request)
    {
        $input = $request->validate([
            'name' => 'required|string|max:100', 'email' => 'required|email|max:254',
            'phone' => 'nullable|string|max:30', 'subject' => 'required|string|max:160',
            'message' => 'required|string|max:4000', 'listing_id' => 'nullable|integer',
            'website' => 'nullable|max:0',
        ]);
        if (!empty($input['listing_id'])) {
            abort_unless(Listing::visible()->whereKey($input['listing_id'])->exists(), 404);
        }
        $enquiry = new Enquiry($input);
        $user = Auth::user();
        if ($user) {
            abort_unless($user->status === 'active', 403);
            $enquiry->sender_id = $user->id;
        }
        $enquiry->save();

        return response()->json(['message' => 'Your enquiry was received.']);
    }

    public function reply(Request $request, string $id)
    {
        $admin = $this->admin($request);
        $input = $request->validate([
            'admin_reply' => 'required|string|max:4000',
            'status' => ['required', Rule::in(['replied', 'closed'])],
        ]);
        $enquiry = Enquiry::findOrFail($id);
        $enquiry->admin_reply = $input['admin_reply'];
        $enquiry->status = $input['status'];
        $enquiry->replied_by = $admin->id;
        $enquiry->replied_at = now();
        $enquiry->save();

        return response()->json(['message' => 'Reply saved in the customer enquiry history.']);
    }

    public function account(Request $request, string $id)
    {
        $admin = $this->admin($request);
        abort_if((string) $admin->id === $id, 422, 'You cannot suspend your own account.');
        $input = $request->validate(['status' => ['required', Rule::in(['active', 'suspended'])]]);
        $user = User::findOrFail($id);
        abort_if($user->role === 'admin', 403, 'Administrator access is managed outside this dashboard.');
        $user->status = $input['status'];
        $user->save();

        return response()->json(['message' => 'Account status saved.']);
    }

    public function publicListings(Request $request)
    {
        $filters = $request->validate([
            'query' => 'nullable|string|max:160', 'area' => 'nullable|string|max:160',
            'category' => 'nullable|string|max:60', 'type' => 'nullable|string|max:20',
            'page' => 'nullable|integer|min:1',
        ]);
        $query = Listing::visible();
        foreach (['category', 'type'] as $field) {
            if (!empty($filters[$field]) && $filters[$field] !== 'all') {
                $query->where($field, $filters[$field]);
            }
        }
        if (!empty($filters['area'])) {
            $query->where('location', 'like', '%'.$filters['area'].'%');
        }
        if (!empty($filters['query'])) {
            $query->where(fn ($q) => $q->where('title', 'like', '%'.$filters['query'].'%')
                ->orWhere('description', 'like', '%'.$filters['query'].'%'));
        }

        return response()->json($query->select(['id', 'title', 'description', 'category', 'type', 'location', 'price', 'image_path'])
            ->latest('published_at')->orderByDesc('id')->paginate(24));
    }
}
