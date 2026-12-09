import type { Game } from '../types/site-data';
import { STORE_APP_BASE_URL } from '../const';
import './GameCard.css';

type GameCardProps = {
  game: Game;
};

function GameCard({ game }: GameCardProps) {
  return (
    <a
      className="game-card-link"
      href={`${STORE_APP_BASE_URL + game.appId}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <article className="game-card">
        <img alt={game.name} src={game.imageUrl} className="game-card-image" />
        <h3>{game.name}</h3>
        {game.discountPct > 0 && <span className="sale-badge">Sale: -{game.discountPct}%</span>}
        <p className="game-card-players">同接数：{game.currentPlayers.toLocaleString()}</p>
      </article>
    </a>
  );
}

export default GameCard;
