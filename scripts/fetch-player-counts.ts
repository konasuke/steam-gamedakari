import { PLAYER_COUNT_API_URL } from './const.ts'

export async function fetchCurrentPlayers(appId: number): Promise<number>{
    const url = new URL(PLAYER_COUNT_API_URL);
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
