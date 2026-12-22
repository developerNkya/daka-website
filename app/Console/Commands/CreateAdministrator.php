<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;

class CreateAdministrator extends Command
{
    protected $signature = 'daka:create-admin';
    protected $description = 'Create an administrator account with a securely prompted password';

    public function handle(): int
    {
        $input = [
            'name' => $this->ask('Administrator name'),
            'email' => mb_strtolower(trim($this->ask('Email address') ?? '')),
            'password' => $this->secret('Password (12–72 bytes)'),
        ];
        $validator = Validator::make($input, [
            'name' => 'required|string|max:100', 'email' => 'required|email|max:254|unique:users,email',
            'password' => ['required', 'string', 'min:12', function ($attribute, $value, $fail) {
                if (strlen($value) > 72 || str_contains($value, "\0")) {
                    $fail('Use a password of at most 72 bytes without null characters.');
                }
            }],
        ]);
        if ($validator->fails()) {
            $this->error($validator->errors()->first());
            return self::FAILURE;
        }
        $user = new User($input);
        $user->role = 'admin';
        $user->save();
        $this->info('Administrator created. Sign in at /workspace.');

        return self::SUCCESS;
    }
}
