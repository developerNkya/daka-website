<?php

namespace App\Workspace;

use Illuminate\Support\Facades\Hash;

final class DatabaseAccounts
{
    public const ROLES = [
        'individual' => 'Individual',
        'buyer' => 'Buyer',
        'supplier' => 'Supplier',
        'investor' => 'Investor',
        'partner' => 'Partner',
    ];

    public function register(array $input): ?array
    {
        try {
            $user = new \App\Models\User();
            $user->fill($input);
            $user->email = mb_strtolower(trim($input['email']));
            $user->role = $input['role'];
            $user->save();

            return $user->account();
        } catch (\Illuminate\Database\UniqueConstraintViolationException) {
            return null;
        }
    }

    public function authenticate(string $email, string $password): ?array
    {
        $user = \App\Models\User::where('email', mb_strtolower(trim($email)))
            ->where('status', 'active')->first();

        return $user && Hash::check($password, $user->password) ? $user->account() : null;
    }
}
