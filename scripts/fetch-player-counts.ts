import { writeFile } from 'node:fs/promises';
import { games } from './games.ts';

type GameData = {
    id: string
    name: string
    currentPlayers: number
}

async function fetchCurrentPlayers(appId: number): Promise<number>{
    const url = new URL('https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/');
    url.searchParams.set('appid', String(appId));

    const response = await fetch(url);
    if(!response.ok){
        throw new Error(`Steam API error: ${response.status}`);
    }

    const data: unknown = await response.json();

    if(typeof data !== 'object' || data === null || !('response' in data)){
        throw new Error(`Error: 応答の形式が不正`);
    }

    if(typeof data.response !== 'object' || data.response === null || !('player_count' in data.response) || typeof data.response.player_count !== 'number'){
        throw new Error(`Error: player_countが不正`);
    }

    return data.response.player_count;
}

const results: GameData[] = [];
for (const game of games){
    const count = await fetchCurrentPlayers(game.appId);
    results.push({id: game.id, name: game.name, currentPlayers: count});
}
const json = JSON.stringify(results, null, 2);
console.log(json);

await writeFile('public/data/data.json', json, 'utf8');
console.log(`ファイルの保存が完了`);