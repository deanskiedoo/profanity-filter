<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use App\Rules\NoProfanity;

class UpdateProfileRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'username' => ['required', 'string', new NoProfanity()],
            'bio' => ['nullable', 'string', new NoProfanity()],
        ];
    }
}
