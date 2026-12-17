import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

type Favorite = { id: number; pokemon_id: number; pokemon_name: string; note: string | null };

export default function FavoritesIndex({ favorites }: { favorites: Favorite[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [noteText, setNoteText] = useState('');

    const image = (id: number) =>
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

    const startEdit = (f: Favorite) => {
        setEditingId(f.id);
        setNoteText(f.note ?? '');
    };

    const saveNote = (f: Favorite) => {
        router.put(`/favorites/${f.id}`, { note: noteText }, {
            preserveScroll: true,
            onSuccess: () => setEditingId(null),
        });
    };

    const remove = (f: Favorite) => {
        if (confirm(`Remove ${f.pokemon_name} from favorites?`)) {
            router.delete(`/favorites/${f.id}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="My Favorites" />
            <div className="mx-auto max-w-4xl p-6">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">My Favorites</h1>
                    <a href="/journey" className="underline">Back to journey</a>
                </div>

                {favorites.length === 0 && <p>No favorites yet. Add some from the journey page.</p>}

                <div className="grid gap-4 md:grid-cols-2">
                    {favorites.map((f) => (
                        <div key={f.id} className="rounded-lg border p-4">
                            <img src={image(f.pokemon_id)} alt={f.pokemon_name} className="mx-auto h-24 w-24" />
                            <p className="text-center text-lg capitalize">{f.pokemon_name}</p>

                            {editingId === f.id ? (
                                <div className="mt-2">
                                    <textarea
                                        value={noteText}
                                        onChange={(e) => setNoteText(e.target.value)}
                                        className="w-full rounded border p-2"
                                        maxLength={500}
                                    />
                                    <div className="mt-2 flex gap-2">
                                        <button onClick={() => saveNote(f)} className="rounded border px-2 py-1 text-sm">Save</button>
                                        <button onClick={() => setEditingId(null)} className="rounded border px-2 py-1 text-sm">Cancel</button>
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-2">
                                    <p className="text-sm">{f.note || 'No note yet.'}</p>
                                    <div className="mt-2 flex gap-2">
                                        <button onClick={() => startEdit(f)} className="rounded border px-2 py-1 text-sm">Edit note</button>
                                        <button onClick={() => remove(f)} className="rounded border px-2 py-1 text-sm">Remove</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}