
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getCharacters } from "@/lib/api";

type Character = {
    id: number;
    name: string;
    status: string;
    species: string;
    gender: string;
    image: string;
};

type Props = {
    search: string;
    status: string;
    gender: string;
};

export default function Results({
    search,
    status,
    gender
}: Props) {

    const [characters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        async function fetchCharacters() {
            try {
                setLoading(true);
                setError("");

                const data = await getCharacters(
                    search,
                    status,
                    gender,
                    controller.signal
                );

                setCharacters(data.results);

            } catch (err) {

                if (!controller.signal.aborted) {
                    setError("Something went wrong. Try again.");
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchCharacters();

        return () => {
            controller.abort();
        };

    }, [search, status, gender]);


    return (
        <section className="w-full max-w-6xl mx-auto px-4 pb-12">

            {/* Loading */}
            {loading && (
                <p className="text-center text-white py-10">
                    Finding characters...
                </p>
            )}

            {/* Error */}
            {!loading && error && (
                <p className="text-center text-red-400 py-10">
                    {error}
                </p>
            )}

            {/* No Results */}
            {!loading && !error && characters.length === 0 && (
                <p className="text-center text-gray-400 py-10">
                    No characters found. Try another search.
                </p>
            )}

            {/* Character Grid */}
            {!loading && !error && characters.length > 0 && (

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {characters.map((character) => (

                        <div
                            key={character.id}
                            className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-green-500 transition"
                        >

                            <Image
                                src={character.image}
                                alt={character.name}
                                width={300}
                                height={300}
                                className="w-full h-64 object-cover"
                            />

                            <div className="p-5">

                                <h2 className="text-white text-xl font-bold">
                                    {character.name}
                                </h2>

                                <div className="mt-3 space-y-2 text-sm">

                                    <p className="text-gray-400">
                                        Status: <span className="text-white">{character.status}</span>
                                    </p>

                                    <p className="text-gray-400">
                                        Species: <span className="text-white">{character.species}</span>
                                    </p>

                                    <p className="text-gray-400">
                                        Gender: <span className="text-white">{character.gender}</span>
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>
            )}

        </section>
    );
}
