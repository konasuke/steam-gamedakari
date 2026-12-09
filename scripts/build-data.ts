import { fetchStoreGameInfo } from './fetch-game-info.ts';
import { fetchCurrentPlayers } from './fetch-player-counts.ts';
import { mkdir, writeFile } from 'node:fs/promises';
import { targetGames } from './games.ts';
import type { StoreGameInfo } from './fetch-game-info.ts';
import type { Game, SiteData } from '../src/types/site-data.ts';

async function buildData() {
  const results: Game[] = [];
  for (const game of targetGames) {
    try {
      const info: StoreGameInfo = await fetchStoreGameInfo(game.appId);
      const currentPlayers = await fetchCurrentPlayers(game.appId);

      results.push({
        appId: game.appId,
        name: info.name,
        currentPlayers: currentPlayers,
        imageUrl: info.imageUrl,
        finalPrice: info.finalPrice,
        discountPct: info.discountPct,
      });
    } catch (e) {
      console.log(`appId: ${game.appId}, id: ${game.id} | ${e}`);
    }
  }

  const siteData: SiteData = {
    updatedAt: new Date().toISOString(),
    games: results,
  };
  const json = JSON.stringify(siteData, null, 2);

  await mkdir('public/data', { recursive: true });
  await writeFile('public/data/data.json', json, 'utf8');
  console.log(`ファイルの保存が完了`);
}

await buildData();
