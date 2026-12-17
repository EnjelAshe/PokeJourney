import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

type Pokemon = { id: number; name: string; image: string };
type Section = { gen: number; name: string; pokemon: Pokemon[]; fallback: boolean };
type Message = { type: 'success' | 'error'; text: string };

export default function Journey({
    sections,
    favoriteIds,
}: {
    sections: Section[];
    favoriteIds: number[];
}) {
    const { auth } = usePage<any>().props;
    const [message, setMessage] = useState<Message | null>(null);

    const addFavorite = (p: Pokemon) => {
        router.post(
            '/favorites',
            { pokemon_id: p.id, pokemon_name: p.name },
            {
                preserveScroll: true,
                onSuccess: () => setMessage({ type: 'success', text: `${p.name} added to favorites.` }),
                onError: (errors) =>
                    setMessage({
                        type: 'error',
                        text: String(Object.values(errors)[0] ?? 'Something went wrong.'),
                    }),
            },
        );
    };

    return (
        <>
            <Head title="Journey" />
            <div className="mx-auto max-w-6xl p-6">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">A Trainer's Journey</h1>
                    {auth?.user ? (
                        <div className="flex items-center gap-4">
                            <a href="/favorites" className="underline">My favorites</a>
                            <a href="/dashboard" className="underline">Dashboard</a>
                            <button
                                onClick={() => router.post('/logout')}
                                className="rounded border px-3 py-1 text-sm"
                            >
                                Log out
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <a href="/login" className="underline">Log in</a>
                            <a href="/register" className="underline">Register</a>
                        </div>
                    )}
                </div>

                {message && (
                    <p
                        className={`mb-4 rounded border p-2 text-sm ${
                            message.type === 'success' ? 'text-green-700' : 'text-red-600'
                        }`}
                    >
                        {message.text}
                    </p>
                )}

                {sections.map((section) => (
                    <section key={section.gen} className="mb-12">
                        <h2 className="mb-4 text-2xl font-bold">{section.name}</h2>
                        {section.fallback && (
                            <p className="mb-2 text-sm text-amber-600">
                                Showing saved data because the API is unavailable.
                            </p>
                        )}
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                            {section.pokemon.map((p) => {
                                const isFavorite = favoriteIds.includes(p.id);

                                return (
                                    <div key={p.id} className="rounded-lg border p-3 text-center">
                                        <img src={p.image} alt={p.name} className="mx-auto h-24 w-24" />
                                        <p className="capitalize">{p.name}</p>
                                        <button
                                            onClick={() => addFavorite(p)}
                                            disabled={isFavorite}
                                            className="mt-2 rounded border px-2 py-1 text-sm disabled:opacity-50"
                                        >
                                            {isFavorite ? 'Favorited' : 'Add to favorites'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
}