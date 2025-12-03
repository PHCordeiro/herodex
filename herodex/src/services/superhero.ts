const API_URL = "https://akabab.github.io/superhero-api/api";

export async function getHeroByName(name: string) {
    const response = await fetch(`${API_URL}/all.json`);
    const heroes = await response.json();

    return heroes.filter((h: any) =>
        h.name.toLowerCase().includes(name.toLowerCase())
    );
}
