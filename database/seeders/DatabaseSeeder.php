<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 他の既存のシーダー（UserSeederなど）のあとに追記します
        $this->call([
            SkillSeeder::class,
            DriveLicenseSeeder::class,
            ItQualificationSeeder::class,
            OtherQualificationSeeder::class,
        ]);
    }
}