<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsAdmin
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // ログインしていない、または管理者フラグが false の場合はアクセス拒否
        if (!auth()->check() || !auth()->user()->is_admin) {
            abort(403, 'このページへのアクセス権限がありません。');
        }

        return $next($request);
    }
}
