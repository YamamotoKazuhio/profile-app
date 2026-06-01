<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProfileTest extends TestCase
{
    use RefreshDatabase;

    /**
     * プロフィールページが正常に表示されるかテスト
     */
    public function test_profile_page_is_displayed(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->get(route('profile.index')); // もし名前付きルートがない場合は '/profile' に戻してください

        $response->assertOk();
    }

    /**
     * ガイドページが正常に表示されるかテスト
     */
    public function test_guide_page_is_displayed(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->get('/profile/guide'); // コントローラーの guide() メソッドのURLに合わせて調整してください

        $response->assertOk();
    }
}