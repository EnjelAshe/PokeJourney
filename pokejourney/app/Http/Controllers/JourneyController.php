<?php

namespace App\Http\Controllers;

use App\Services\PokeApiService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JourneyController extends Controller
{
    public function index(Request $request, PokeApiService $pokeApi)
    {
        $regions = [
            ['gen' => 1, 'name' => 'Kanto'],
            ['gen' => 2, 'name' => 'Johto'],
            ['gen' => 3, 'name' => 'Hoenn'],
        ];

        $sections = collect($regions)->map(function ($region) use ($pokeApi) {
            $data = $pokeApi->generation($region['gen']);

            return $region + [
                'pokemon' => $data['pokemon'],
                'fallback' => $data['fallback'],
            ];
        });

        return Inertia::render('journey', [
            'sections' => $sections,
            'favoriteIds' => $request->user()
                ? $request->user()->favorites()->pluck('pokemon_id')
                : [],
        ]);
    }
}