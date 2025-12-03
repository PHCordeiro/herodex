import "./HeroCard.css";

interface HeroCardProps {
    name: string;
    image: string;
    fullName: string;
    gender: string;
    race: string;
    occupation: string;
}

export default function HeroCard({
    name,
    image,
    fullName,
    gender,
    race,
    occupation,
}: HeroCardProps) {
    return (
        <div className="snap-card">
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
    );
}
