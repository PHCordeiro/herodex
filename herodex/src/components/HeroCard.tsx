import { useState } from "react";
import "./HeroCard.css";

interface HeroCardProps {
    name: string;
    image: string;
    fullName: string;
    gender: string;
    race: string;
    occupation: string;
    powerstats: PowerStats;
}

export interface PowerStats {
    intelligence: number;
    strength: number;
    speed: number;
    durability: number;
    power: number;
    combat: number;
}

export default function HeroCard({
    name,
    image,
    fullName,
    gender,
    race,
    occupation,
    powerstats,
}: HeroCardProps) {

    const [flipped, setFlipped] = useState(false);

    return (
        <div
            className={`snap-card ${flipped ? "flipped" : ""}`}
            onClick={() => setFlipped(!flipped)}
        >
            <div className="snap-card-inner">

                {/* FRENTE */}
                <div className="snap-card-front">
                    <div className="snap-card-image">
                        <img src={image} alt={name} />
                    </div>

                    <div className="snap-card-content">
                        <h2>{name}</h2>

                        <p><strong>Nome:</strong> {fullName || "—"}</p>
                        <p><strong>Gênero:</strong> {gender || "—"}</p>
                        <p><strong>Raça:</strong> {race || "—"}</p>
                        <p><strong>Ocupação:</strong> {occupation || "—"}</p>
                    </div>
                </div>

                {/* VERSO */}
                <div className="snap-card-back">
                    <h3>Status</h3>

                    <ul className="stats-list">
                        <li>🧠 Inteligência: {powerstats.intelligence}</li>
                        <li>💪 Força: {powerstats.strength}</li>
                        <li>⚡ Velocidade: {powerstats.speed}</li>
                        <li>🛡 Resistência: {powerstats.durability}</li>
                        <li>🔥 Poder: {powerstats.power}</li>
                        <li>⚔ Combate: {powerstats.combat}</li>
                    </ul>
                </div>

            </div>
        </div>
    );
}
