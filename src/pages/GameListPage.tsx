import { useEffect, useState } from 'react';
import GameCard from '../components/GameCard';
import './GameListPage.css';
import type { Game, SiteData } from '../types/site-data';

type SortOrder = 'players-desc' | 'players-asc' | 'name';

function GameListPage() {
  const [updatedAt, setUpdatedAt] = useState<string>('');
  const [gameList, setGameList] = useState<Game[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState<SortOrder>('players-desc');

  useEffect(() => {
    async function loadGames() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/data.json`, {
          cache: 'no-store',
        });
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

  const sortedGameList = [...gameList];
  sortedGameList.sort((a, b) => {
    let result = 0;
    if (sortOrder === 'players-desc') result = b.currentPlayers - a.currentPlayers;
    if (sortOrder === 'players-asc') result = a.currentPlayers - b.currentPlayers;
    if (sortOrder === 'name') result = a.name.localeCompare(b.name);
    return result;
  });

  return (
    <main>
      <h1>げーむだかり</h1>
      <p className="updated-at">
        {updatedAt && `更新日時：${new Date(updatedAt).toLocaleString('ja-JP')}`}
      </p>
      {isLoading && <p>Now Loading...</p>}
      {errorMessage && <p>{errorMessage}</p>}
      <div className="sort-area">
        <label>
          Sort:{' '}
          <select
            className="sort-select"
            value={sortOrder}
            onChange={(event) => {
              setSortOrder(event.target.value as SortOrder);
            }}
          >
            <option value="players-desc">同接数: 降順</option>
            <option value="players-asc">同接数: 昇順</option>
            <option value="name">名前順</option>
          </select>
        </label>
      </div>
      <section className="game-grid">
        {sortedGameList.map((game) => (
          <GameCard key={game.appId} game={game} />
        ))}
      </section>
    </main>
  );
}

export default GameListPage;
