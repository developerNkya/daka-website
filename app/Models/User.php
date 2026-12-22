<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable
{
    protected $fillable = ['name', 'email', 'password', 'organisation'];
    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return ['password' => 'hashed'];
    }

    public function account(): array
    {
        return [
            'id' => (string) $this->id, 'name' => $this->name, 'email' => $this->email,
            'organisation' => $this->organisation ?? '', 'roleId' => $this->role,
            'role' => $this->role === 'admin' ? 'Administrator' : ucfirst($this->role),
        ];
    }
}
