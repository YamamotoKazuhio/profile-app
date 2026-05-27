<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DriveLicenseSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('drive_licenses')->truncate();

        $licenses = [
            // 第一種運転免許【四輪車・特殊車両・けん引】
            ['id' => 1, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '大型自動車第一種免許', 'display_order' => 1],
            ['id' => 2, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '中型自動車第一種免許', 'display_order' => 2],
            ['id' => 3, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '中型自動車第一種免許（8t限定）', 'display_order' => 3],
            ['id' => 4, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '準中型自動車免許', 'display_order' => 4],
            ['id' => 5, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '準中型自動車免許（5t限定）', 'display_order' => 5],
            ['id' => 6, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '普通自動車第一種免許', 'display_order' => 6],
            ['id' => 7, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '普通自動車第一種免許（AT限定）', 'display_order' => 7],
            ['id' => 8, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '大型特殊自動車免許', 'display_order' => 8],
            ['id' => 9, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '小型特殊自動車免許', 'display_order' => 9],
            ['id' => 10, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '牽引（けん引）免許', 'display_order' => 10],
            ['id' => 11, 'category' => '第一種運転免許', 'sub_category' => '【四輪車・特殊車両・けん引】', 'name' => '牽引（けん引）第一種免許（小型トレーラー限定）', 'display_order' => 11],

            // 第一種運転免許【二輪車・原付】
            ['id' => 12, 'category' => '第一種運転免許', 'sub_category' => '【二輪車・原付】', 'name' => '大型自動二輪車免許', 'display_order' => 12],
            ['id' => 13, 'category' => '第一種運転免許', 'sub_category' => '【二輪車・原付】', 'name' => '大型自動二輪車免許（AT限定）', 'display_order' => 13],
            ['id' => 14, 'category' => '第一種運転免許', 'sub_category' => '【二輪車・原付】', 'name' => '普通自動二輪車免許', 'display_order' => 14],
            ['id' => 15, 'category' => '第一種運転免許', 'sub_category' => '【二輪車・原付】', 'name' => '普通自動二輪車免許（AT限定）', 'display_order' => 15],
            ['id' => 16, 'category' => '第一種運転免許', 'sub_category' => '【二輪車・原付】', 'name' => '小型限定普通自動二輪車免許（125cc以下）', 'display_order' => 16],
            ['id' => 17, 'category' => '第一種運転免許', 'sub_category' => '【二輪車・原付】', 'name' => '小型限定普通自動二輪車免許（AT限定）', 'display_order' => 17],
            ['id' => 18, 'category' => '第一種運転免許', 'sub_category' => '【二輪車・原付】', 'name' => '原動機付自転車免許（50cc以下）', 'display_order' => 18],

            // 第二種運転免許（旅客運送）
            ['id' => 19, 'category' => '第二種運転免許（旅客運送）', 'sub_category' => 'ー', 'name' => '大型自動車第二種免許', 'display_order' => 19],
            ['id' => 20, 'category' => '第二種運転免許（旅客運送）', 'sub_category' => 'ー', 'name' => '中型自動車第二種免許', 'display_order' => 20],
            ['id' => 21, 'category' => '第二種運転免許（旅客運送）', 'sub_category' => 'ー', 'name' => '中型自動車第二種免許（8t限定）', 'display_order' => 21],
            ['id' => 22, 'category' => '第二種運転免許（旅客運送）', 'sub_category' => 'ー', 'name' => '普通自動車第二種免許', 'display_order' => 22],
            ['id' => 23, 'category' => '第二種運転免許（旅客運送）', 'sub_category' => 'ー', 'name' => '普通自動車第二種免許（AT限定）', 'display_order' => 23],
            ['id' => 24, 'category' => '第二種運転免許（旅客運送）', 'sub_category' => 'ー', 'name' => '大型特殊自動車第二種免許', 'display_order' => 24],
            ['id' => 25, 'category' => '第二種運転免許（旅客運送）', 'sub_category' => 'ー', 'name' => '牽引（けん引）第二種免許', 'display_order' => 25],

            // 仮運転免許（練習用）
            ['id' => 26, 'category' => '仮運転免許（練習用）', 'sub_category' => 'ー', 'name' => '大型自動車仮免許', 'display_order' => 26],
            ['id' => 27, 'category' => '仮運転免許（練習用）', 'sub_category' => 'ー', 'name' => '中型自動車仮免許', 'display_order' => 27],
            ['id' => 28, 'category' => '仮運転免許（練習用）', 'sub_category' => 'ー', 'name' => '準中型自動車仮免許', 'display_order' => 28],
            ['id' => 29, 'category' => '仮運転免許（練習用）', 'sub_category' => 'ー', 'name' => '普通自動車仮免許', 'display_order' => 29],
        ];

        DB::table('drive_licenses')->insert($licenses);
    }
}