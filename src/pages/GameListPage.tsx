import GameCard from "../components/GameCard";
import { games} from "../data/games";
import './GameListPage.css'

function GameListPage(){
    return (
        <main>
            <h1>Steamでプレイ中の人数</h1>
            <section className="game-grid">
                {games.map((game) => (
                    <GameCard key={game.id} game={game} />
                ))}
            </section>
        </main>
    );
}

export default GameListPage;