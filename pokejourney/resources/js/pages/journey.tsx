import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

type Pokemon = { id: number; name: string; image: string };
type Section = { gen: number; name: string; pokemon: Pokemon[]; fallback: boolean };
type Message = { type: 'success' | 'error'; text: string };

const PAGE_SIZE = 24;

const themes: Record<number, { slug: string; tagline: string; story: string; accent: string; bg: string }> = {
    1: {
        slug: 'kanto',
        tagline: 'Where every journey begins',
        story: 'Kanto is the first stop for most trainers. These are the original 151 species, from the starters you choose in Pallet Town to the legends hiding in Cerulean Cave.',
        accent: '#ef4444',
        bg: '#2a1216',
    },
    2: {
        slug: 'johto',
        tagline: 'Old traditions, new friends',
        story: 'Johto is a land of ancient towers and quiet forests. Here the Pokedex grows with 100 new species, including the Eevee evolutions Espeon and Umbreon.',
        accent: '#f59e0b',
        bg: '#2a2110',
    },
    3: {
        slug: 'hoenn',
        tagline: 'Sea, sky and storms',
        story: 'Hoenn is a tropical region shaped by water and weather. Its 135 species include the dragons and legends that rule the ocean, the land and the sky.',
        accent: '#22c55e',
        bg: '#0f2a22',
    },
};

const transitions: Record<number, string> = {
    1: 'With your first badge in your pocket, you board a ship and sail west. A new region appears on the horizon: Johto.',
    2: 'After finishing the Johto league, a long sea route carries you south to the warm coast of Hoenn.',
};

export default function Journey({
    sections,
    favoriteIds,
}: {
    sections: Section[];
    favoriteIds: number[];
}) {
    const { auth } = usePage<any>().props;
    const [message, setMessage] = useState<Message | null>(null);
    const [visible, setVisible] = useState<Record<number, number>>({});

    const goTo = (id: string) =>
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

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
            <Head title="A Trainer's Journey">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div style={{ background: '#0b1020', color: '#e5e7eb', minHeight: '100vh', fontFamily: 'Fredoka, sans-serif' }}>
                {/* Top navigation */}
                <nav
                    className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 px-4 py-3"
                    style={{ background: 'rgba(11,16,32,0.92)', borderBottom: '1px solid #1f2937' }}
                >
                    <div className="flex flex-wrap gap-4">
                        {sections.map((s) => (
                            <button key={s.gen} onClick={() => goTo(themes[s.gen].slug)} style={{ color: themes[s.gen].accent }}>
                                {s.name}
                            </button>
                        ))}
                    </div>
                    {auth?.user ? (
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                            <a href="/favorites" className="underline">My favorites</a>
                            <a href="/dashboard" className="underline">Dashboard</a>
                            <button onClick={() => router.post('/logout')} className="rounded border px-3 py-1">
                                Log out
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 text-sm">
                            <a href="/login" className="underline">Log in</a>
                            <a href="/register" className="underline">Register</a>
                        </div>
                    )}
                </nav>

                {/* Introduction */}
                <header className="mx-auto max-w-3xl px-6 py-16 text-center">
                    <h1 className="mb-4 text-4xl font-bold md:text-5xl">A Trainer's Journey</h1>
                    <p className="mb-4 text-lg">
                        Travel through three regions in the order they were discovered, from the first generation to
                        the third. Each chapter introduces the Pokemon of that land.
                    </p>
                    <p className="mb-6 text-sm opacity-80">
                        How to use this page: scroll through the chapters, then log in to save your favorite Pokemon
                        and keep a personal note about each one.
                    </p>
                    <button
                        onClick={() => goTo('kanto')}
                        className="rounded-full px-6 py-2 font-semibold"
                        style={{ background: themes[1].accent, color: '#fff' }}
                    >
                        Begin the journey
                    </button>
                </header>

                {message && (
                    <p
                        className="mx-auto mb-4 max-w-3xl rounded border p-2 text-center text-sm"
                        style={{ color: message.type === 'success' ? '#86efac' : '#fca5a5' }}
                    >
                        {message.text}
                    </p>
                )}

                {/* Chapters */}
                {sections.map((section, index) => {
                    const theme = themes[section.gen];
                    const shown = visible[section.gen] ?? PAGE_SIZE;
                    const list = section.pokemon.slice(0, shown);

                    return (
                        <div key={section.gen}>
                            <section
                                id={theme.slug}
                                className="px-6 py-12"
                                style={{ background: theme.bg, borderTop: `4px solid ${theme.accent}` }}
                            >
                                <div className="mx-auto max-w-6xl">
                                    <p className="text-sm uppercase tracking-widest" style={{ color: theme.accent }}>
                                        Chapter {index + 1}
                                    </p>
                                    <h2 className="mb-1 text-3xl font-bold">{section.name}</h2>
                                    <p className="mb-3 italic opacity-80">{theme.tagline}</p>
                                    <p className="mb-6 max-w-3xl">{theme.story}</p>

                                    {section.fallback && (
                                        <p className="mb-3 text-sm text-amber-400">
                                            Showing saved data because the API is unavailable.
                                        </p>
                                    )}

                                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
                                        {list.map((p) => {
                                            const isFavorite = favoriteIds.includes(p.id);

                                            return (
                                                <div
                                                    key={p.id}
                                                    title={`Pokedex number ${p.id}`}
                                                    className="rounded-lg p-3 text-center"
                                                    style={{ border: `1px solid ${theme.accent}55`, background: 'rgba(255,255,255,0.04)' }}
                                                >
                                                    <p className="text-xs opacity-60">#{String(p.id).padStart(3, '0')}</p>
                                                    <img
                                                        src={p.image}
                                                        alt={p.name}
                                                        width={96}
                                                        height={96}
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="mx-auto h-24 w-24"
                                                        style={{ imageRendering: 'pixelated' }}
                                                    />
                                                    <p className="capitalize">{p.name}</p>
                                                    <button
                                                        onClick={() => addFavorite(p)}
                                                        disabled={isFavorite}
                                                        className="mt-2 rounded px-2 py-1 text-sm disabled:opacity-50"
                                                        style={{ border: `1px solid ${theme.accent}`, color: theme.accent }}
                                                    >
                                                        {isFavorite ? 'Favorited' : 'Add to favorites'}
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="mt-6 text-center">
                                        <p className="mb-2 text-sm opacity-70">
                                            Showing {list.length} of {section.pokemon.length}
                                        </p>
                                        {shown < section.pokemon.length && (
                                            <button
                                                onClick={() =>
                                                    setVisible({ ...visible, [section.gen]: shown + PAGE_SIZE })
                                                }
                                                className="rounded-full px-5 py-2"
                                                style={{ border: `1px solid ${theme.accent}`, color: theme.accent }}
                                            >
                                                Show more
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </section>

                            {transitions[section.gen] && (
                                <div className="px-6 py-10 text-center">
                                    <p className="mx-auto max-w-2xl italic opacity-80">{transitions[section.gen]}</p>
                                </div>
                            )}
                        </div>
                    );
                })}

                <footer className="px-6 py-10 text-center text-sm opacity-60">
                    Data from PokeAPI.
                </footer>
            </div>
        </>
    );
}