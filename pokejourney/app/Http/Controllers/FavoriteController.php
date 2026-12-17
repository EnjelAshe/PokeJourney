<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class FavoriteController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('favorites/index', [
            'favorites' => $request->user()->favorites()->latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'pokemon_id' => ['required', 'integer', 'min:1'],
            'pokemon_name' => ['required', 'string', 'max:100'],
            'note' => ['nullable', 'string', 'max:500'],
        ]);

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