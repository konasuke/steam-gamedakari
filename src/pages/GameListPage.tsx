import { useEffect, useState } from 'react';
import GameCard from '../components/GameCard';
import './GameListPage.css';
import type { Game, SiteData } from '../types/site-data';

function GameListPage() {
  const [updatedAt, setUpdatedAt] = useState<string>('');
  const [gameList, setGameList] = useState<Game[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadGames() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/data.json`);
        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const data: SiteData = await response.json();
        setUpdatedAt(data.updatedAt);
        setGameList(data.games);
      } catch (error) {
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
      <h1>げーむだかり</h1>
      <p className="updated-at">
        {updatedAt && `更新日時：${new Date(updatedAt).toLocaleString('ja-JP')}`}
      </p>
      {isLoading && <p>Now Loading...</p>}
      {errorMessage && <p>{errorMessage}</p>}
      <section className="game-grid">
        {gameList.map((game) => (
          <GameCard key={game.appId} game={game} />
        ))}
      </section>
    </main>
  );
}

export default GameListPage;
