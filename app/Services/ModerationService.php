<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class ModerationService
{
    public function check(string $text): bool
    {
        try {

            $response = Http::timeout(2)->post(
                config('services.moderation.url'),
                [
                    'text' => $text
                ]
            );

            return $response->json()['contains_profanity'] ?? true;

        } catch (\Exception $e) {
            return true; // Fail-safe blocking
        }
    }
}
