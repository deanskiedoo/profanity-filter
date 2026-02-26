<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateProfileRequest;
use Illuminate\Support\Facades\Auth;

class ProfileController extends Controller
{
    public function update(UpdateProfileRequest $request)
    {
        $user = Auth::user();

        if (!$user) {
            abort(403, 'Not authenticated');
        }

        $user->update([
            'username' => $request->username,
            'bio' => $request->bio,
        ]);

        return back()->with('success', 'Profile updated!');
    }
}
