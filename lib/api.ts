
const BASE_URL = "https://rickandmortyapi.com/api";

export async function getCharacters(
    search: string,
    status: string,
    gender: string,
    signal?: AbortSignal
) {
    const params = new URLSearchParams();

    if (search.trim()) {
        params.append("name", search.trim());
    }

    if (status !== "All") {
        params.append("status", status);
    }

    if (gender !== "All") {
        params.append("gender", gender);
    }

    const response = await fetch(
        `${BASE_URL}/character?${params.toString()}`,
        {
            cache: "no-store",
            signal
        }
    );

    // The API returns 404 when no characters match.
    if (response.status === 404) {
        return { results: [] };
    }

    if (!response.ok) {
        throw new Error("Failed to fetch characters");
    }

    return await response.json();
}
