<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class PokeApiService
{
    private const BASE_URL = 'https://pokeapi.co/api/v2';
    private const CACHE_TTL = 60 * 60 * 24; // 24 hours

    public function generation(int $gen): array
    {
        $key = "pokeapi.generation.{$gen}";

        if (Cache::has($key)) {
            return ['pokemon' => Cache::get($key), 'fallback' => false];
        }

        try {
            $response = Http::timeout(8)->retry(2, 200)
                ->get(self::BASE_URL . "/generation/{$gen}");
            $response->throw();

            $pokemon = collect($response->json('pokemon_species'))
                ->map(function ($species) {
                    preg_match('#/pokemon-species/(\d+)/?$#', $species['url'], $m);
                    $id = (int) ($m[1] ?? 0);

                    return [
                        'id' => $id,
                        'name' => $species['name'],
                        'image' => $this->imageUrl($id),
                    ];
                })
                ->filter(fn ($p) => $p['id'] > 0)
                ->sortBy('id')
                ->values()
                ->all();

            Cache::put($key, $pokemon, self::CACHE_TTL);

            return ['pokemon' => $pokemon, 'fallback' => false];
        } catch (\Throwable $e) {
            Log::warning("PokeAPI failed for generation {$gen}: " . $e->getMessage());

            return ['pokemon' => $this->fallback($gen), 'fallback' => true];
        }
    }

        public function allPokemonIndex(): array
    {
        $map = [];
        $fallback = false;

        foreach ([1, 2, 3] as $gen) {
            $data = $this->generation($gen);

            if ($data['fallback']) {
                $fallback = true;
            }

            foreach ($data['pokemon'] as $p) {
                $map[$p['id']] = $p['name'];
            }
        }

        return ['map' => $map, 'fallback' => $fallback];
    }

    private function fallback(int $gen): array
    {
        $path = resource_path('data/pokemon-fallback.json');
        $data = json_decode(file_get_contents($path), true);

        return collect($data[(string) $gen] ?? [])
            ->map(fn ($p) => $p + ['image' => $this->imageUrl($p['id'])])
            ->all();
    }

    private function imageUrl(int $id): string
    {
        return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{$id}.png";
    }

    
}