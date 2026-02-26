<?php declare(strict_types=1);

namespace App\Rules;

use App\Services\ModerationService;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

class NoProfanity implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $service = app(ModerationService::class);

        if ($service->check($value)) {
            $fail("The {$attribute} contains inappropriate language.");
        }
    }
}
