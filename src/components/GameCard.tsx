import type{ Game }  from "../data/games";
import "./GameCard.css"

type GameCardProps = {
    game: Game
}

function GameCard({ game }: GameCardProps) {

    return (
        <article className="game-card">
            <h2>{game.name}</h2>
            <p>{game.currentPlayers.toLocaleString()}人</p>
        </article>
    );
}

export default GameCard;