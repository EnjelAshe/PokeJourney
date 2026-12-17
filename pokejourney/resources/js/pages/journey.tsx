import { Head, router, usePage } from '@inertiajs/react';

type Pokemon = { id: number; name: string; image: string };
type Section = { gen: number; name: string; pokemon: Pokemon[]; fallback: boolean };

export default function Journey({ sections }: { sections: Section[] }) {
    const { auth } = usePage<any>().props;

    const addFavorite = (p: Pokemon) => {
        router.post(
            '/favorites',
            { pokemon_id: p.id, pokemon_name: p.name },
            { preserveScroll: true },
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

                {sections.map((section) => (
                    <section key={section.gen} className="mb-12">
                        <h2 className="mb-4 text-2xl font-bold">{section.name}</h2>
                        {section.fallback && (
                            <p className="mb-2 text-sm text-amber-600">
                                Showing saved data because the API is unavailable.
                            </p>
                        )}
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                            {section.pokemon.map((p) => (
                                <div key={p.id} className="rounded-lg border p-3 text-center">
                                    <img src={p.image} alt={p.name} className="mx-auto h-24 w-24" />
                                    <p className="capitalize">{p.name}</p>
                                    <button
                                        onClick={() => addFavorite(p)}
                                        className="mt-2 rounded border px-2 py-1 text-sm"
                                    >
                                        Add to favorites
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
}