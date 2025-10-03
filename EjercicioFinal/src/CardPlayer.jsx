// src/CardPlayer.jsx
import './CardPlayer.css';

function CardPlayer({ player }) {
  return (
    <div className="card">
      <img src={player.image} alt={player.name} />
      <h2>{player.name}</h2>
      <p><strong>Profesión:</strong> {player.profession}</p>
      <p><strong>Premios:</strong> {player.awards}</p>
      <p><strong>Logros:</strong> {player.discoveries}</p>
    </div>
  );
}

export default CardPlayer;

