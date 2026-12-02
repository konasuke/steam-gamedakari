import { useEffect, useState } from "react";
import GameCard from "../components/GameCard";
import './GameListPage.css'
import type { Game } from "../data/games";



function GameListPage(){
    const [gameList, setGameList] = useState<Game[]>([]);
    const [errorMessage, setErrorMessage] = useState<string|null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadGames(){
            try{
                const response = await fetch(`${import.meta.env.BASE_URL}data/data.json`);
                if(!response.ok){
                    throw new Error(`Error: ${response.status}`);
                }

                const data: Game[] = await response.json();
                setGameList(data);
            } catch(error) {
                console.error(error);
                setErrorMessage(`読み込みに失敗`);
            } finally {
                setIsLoading(false);
            }

        }
        loadGames();
    }, []);

    return (
        <main>
            <h1>Steamでプレイ中の人数</h1>
            {isLoading && <p>Now Loading...</p>}
            {errorMessage && <p>{errorMessage}</p>}
            <section className="game-grid">
                {gameList.map((game) => (
                    <GameCard key={game.id} game={game} />
                ))}
            </section>
        </main>
    );
}

export default GameListPage;