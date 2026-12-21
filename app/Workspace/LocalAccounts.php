<?php

namespace App\Workspace;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

final class LocalAccounts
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
        $store = Cache::store('workspace_accounts');
        $emailKey = $this->emailKey($input['email']);
        $password = Hash::make($input['password']);

        return $store->lock($emailKey.':registration', 10)->block(5, function () use ($input, $store, $emailKey, $password) {
            if ($store->has($emailKey)) {
                return null;
            }

            $account = [
                'id' => (string) Str::uuid(),
                'roleId' => $input['role'],
                'role' => self::ROLES[$input['role']],
                'name' => $input['name'],
                'organisation' => $input['organisation'] ?? '',
                'email' => $input['email'],
            ];

            $store->forever('account:'.$account['id'], $account + ['password' => $password]);
            $store->forever($emailKey, $account['id']);

            return $account;
        });
    }

    public function authenticate(string $email, string $password): ?array
    {
        $id = Cache::store('workspace_accounts')->get($this->emailKey($email));
        $record = $id ? $this->record($id) : null;

        return $record && Hash::check($password, $record['password'])
            ? $this->find($id)
            : null;
    }

    public function find(string $id): ?array
    {
        $record = $this->record($id);
        if ($record) {
            unset($record['password']);
        }

        return $record;
    }

    private function record(string $id): ?array
    {
        return Cache::store('workspace_accounts')->get('account:'.$id);
    }

    private function emailKey(string $email): string
    {
        return 'email:'.mb_strtolower(trim($email));
    }
}
