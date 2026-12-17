<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use App\Services\PokeApiService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class FavoriteController extends Controller
{
    public function index(Request $request, PokeApiService $pokeApi)
    {
        $index = $pokeApi->allPokemonIndex();

        $favorites = $request->user()->favorites()->latest()->get()->map(function ($f) use ($index) {
            $status = 'unknown';
            $currentName = null;

            if (! $index['fallback']) {
                if (isset($index['map'][$f->pokemon_id])) {
                    $status = 'available';
                    $currentName = $index['map'][$f->pokemon_id];
                } else {
                    $status = 'removed';
                }
            }

            return [
                'id' => $f->id,
                'pokemon_id' => $f->pokemon_id,
                'pokemon_name' => $f->pokemon_name,
                'note' => $f->note,
                'status' => $status,
                'current_name' => $currentName,
            ];
        });

        return Inertia::render('favorites/index', ['favorites' => $favorites]);
    }

    public function store(Request $request, PokeApiService $pokeApi)
    {
        $data = $request->validate([
            'pokemon_id' => ['required', 'integer', 'min:1'],
            'pokemon_name' => ['required', 'string', 'max:100'],
            'note' => ['nullable', 'string', 'max:500'],
        ]);

        $index = $pokeApi->allPokemonIndex();

        if (! $index['fallback'] && ! isset($index['map'][$data['pokemon_id']])) {
            return back()->withErrors([
                'pokemon_id' => 'That Pokemon is not available in the API.',
            ]);
        }

        $request->user()->favorites()->firstOrCreate(
            ['pokemon_id' => $data['pokemon_id']],
            $data
        );

        return back();
    }

    public function update(Request $request, Favorite $favorite)
    {
        Gate::authorize('update', $favorite);

        $data = $request->validate([
            'note' => ['nullable', 'string', 'max:500'],
        ]);

        $favorite->update($data);

        return back();
    }

    public function destroy(Favorite $favorite)
    {
        Gate::authorize('delete', $favorite);

        $favorite->delete();

        return back();
    }
}