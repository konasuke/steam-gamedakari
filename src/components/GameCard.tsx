import type { Game } from '../types/site-data';
import './GameCard.css';

type GameCardProps = {
  game: Game;
};

function GameCard({ game }: GameCardProps) {
  return (
    <article className="game-card">
      <img alt={game.name} src={game.imageUrl} className="game-card-image" />
      <h3>{game.name}</h3>
      <p>{game.currentPlayers.toLocaleString()}人</p>
    </article>
  );
}

export default GameCard;
