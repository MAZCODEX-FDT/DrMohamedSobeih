<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->firstOrCreate(
            ['email' => env('ADMIN_EMAIL', 'admin@dr-mohamedhassan.com')],
            [
                'name' => env('ADMIN_NAME', 'Clinic Admin'),
                'password' => Hash::make(env('ADMIN_PASSWORD', 'ChangeMe!2026')),
                'email_verified_at' => now(),
            ],
        );

        $this->call(ContentSeeder::class);
    }
}
