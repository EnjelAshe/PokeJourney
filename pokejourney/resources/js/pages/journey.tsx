import { Head } from '@inertiajs/react';

type Pokemon = { id: number; name: string; image: string };
type Section = { gen: number; name: string; pokemon: Pokemon[]; fallback: boolean };

export default function Journey({ sections }: { sections: Section[] }) {
    return (
        <>
            <Head title="Journey" />
            <div className="mx-auto max-w-6xl p-6">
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
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
}