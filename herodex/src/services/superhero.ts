const API_URL =
  "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json";

let cache: any[] | null = null;

function normalize(text: string) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

export async function getHeroByName(name: string) {
    if (!cache) {
        const res = await fetch(API_URL);
        cache = await res.json();
    }

    const heroes = cache ?? []; 

    const search = normalize(name);

    return heroes.filter(h => {
        const heroName = normalize(h.name);
        const aliases =
            h.biography?.aliases
                ?.map((a: string) => normalize(a))
                .join(" ") || "";

        return heroName.includes(search) || aliases.includes(search);
    });
}
