<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class OtherQualificationSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('other_qualifications')->truncate();

        $qualifications = [
            [
                'id' => 1,
                'name' => 'TOEIC 750点',
                'acquired_date' => '2022-10-15',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => 2,
                'name' => '簿記検定2級',
                'acquired_date' => '2023-03-20',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => 3,
                'name' => '英語検定3級',
                'acquired_date' => '2023-07-20',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        DB::table('other_qualifications')->insert($qualifications);
    }
}