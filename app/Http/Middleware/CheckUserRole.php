<?php

namespace App\Http\Middleware;

use App\Models\Cooperative;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class CheckUserRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = Auth::user();
        $cooperativeAdmin = Cooperative::where('leader_id', $user->id)->exists();

        // Check if user is admin OR leader of Cooperative table
        if ($user->role === 'admin' || $cooperativeAdmin) {
            return $next($request);
        }

        // Redirect other users to their dashboard
        return redirect("/user-dashboard");
    }
}
