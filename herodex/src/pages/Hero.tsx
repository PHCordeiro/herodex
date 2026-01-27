import { useState } from "react";
import { getHeroByName } from "../services/superhero";
import HeroCard from "../components/HeroCard";

interface HeroApi {
    id: number;
    name: string;
    images: {
        lg: string;
    };
    biography: {
        fullName: string;
    };
    appearance: {
        gender: string;
        race: string;
    };
    work: {
        occupation: string;
    };
    powerstats: {
        intelligence: number;
        strength: number;
        speed: number;
        durability: number;
        power: number;
        combat: number;
    };
}

export default function Hero() {
    const [name, setName] = useState("");
    const [heroes, setHeroes] = useState<HeroApi[]>([]);
    const [hasSearched, setHasSearched] = useState(false);

    async function handleSearch() {
        if (!name.trim()) return;

        setHasSearched(true);

        const data = await getHeroByName(name);
        setHeroes(data);
    }

    return (
        <div style={{ padding: "40px", color: "white" }}>
            <div className="search-container">
                <h1>Buscar Herói</h1>

                <input
                    type="text"
                    placeholder="Digite o nome do herói"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleSearch();
                    }}
                    style={{ padding: "10px", width: "250px" }}
                />

                <button
                    onClick={handleSearch}
                    style={{
                        marginLeft: "10px",
                        padding: "10px 20px",
                        cursor: "pointer",
                    }}
                >
                    Buscar
                </button>
            </div>

            <div
                style={{
                    marginTop: "30px",
                    display: "flex",
                    gap: "60px",
                    flexWrap: "wrap",
                    justifyContent: "center",
                }}
            >
                {heroes.map((hero) => (
                    <HeroCard
                        key={hero.id}
                        name={hero.name}
                        image={hero.images.lg}
                        fullName={hero.biography.fullName}
                        gender={hero.appearance.gender}
                        race={hero.appearance.race}
                        occupation={hero.work.occupation}
                        powerstats={hero.powerstats}
                    />
                ))}
            </div>

            {/* Mensagem de boas-vindas */}
            {!hasSearched && (
                <p style={{ marginTop: "30px", textAlign: "center", opacity: 0.8 }}>
                    👋 Bem-vindo! Digite o nome de um herói para começar.
                </p>
            )}

            {/* Mensagem de erro após busca */}
            {hasSearched && heroes.length === 0 && (
                <p style={{ marginTop: "30px", textAlign: "center" }}>
                    ❌ Nenhum herói encontrado. Verifique o nome digitado.
                </p>
            )}
        </div>
    );
}
