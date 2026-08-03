interface CardProps {
    titulo: string;
    valor: string | number;
    cor?: string;
}

function Card({ titulo, valor, cor }: CardProps) {
    return (
        <div className="card" style={{ borderTop: `5px solid ${cor || "#333"}` }}>
            <h3>{titulo}</h3>
            <p>{valor}</p>
        </div>
    );
}

export default Card;