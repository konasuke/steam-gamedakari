import { fetchStoreGameInfo } from './fetch-game-info.ts';
import { fetchCurrentPlayers } from './fetch-player-counts.ts';
import type {StoreGameInfo} from './fetch-game-info.ts';
import { writeFile } from 'node:fs/promises';
import { targetGames } from './games.ts';

type SiteData = {
    updatedAt: string,
    games: Game[]
}

type Game = {
    appId: number
    name: string
    currentPlayers: number
    imageUrl: string
}

async function buildData(){

    const results: Game[] = [];
    for(const game of targetGames){
        const info: StoreGameInfo = await fetchStoreGameInfo(game.appId);
        const currentPlayers = await fetchCurrentPlayers(game.appId);

        results.push({
            appId: game.appId,
            name: info.name,
            currentPlayers: currentPlayers,
            imageUrl: info.imageUrl,
        });
    }

    const siteData: SiteData = {
        updatedAt: new Date().toISOString(),
        games: results
    }
    const json = JSON.stringify(siteData, null, 2);
    console.log(json);

    await writeFile('public/data/data.json', json, 'utf8');
    console.log(`ファイルの保存が完了`);
}

await buildData();
