import { STORE_ITEMS_API_URL, STORE_ASSET_BASE_URL } from './const.ts'

export type StoreGameInfo = {
    appId: number
    name: string
    imageUrl: string
}

export async function fetchStoreGameInfo(appId: number): Promise<StoreGameInfo> {
    const url = new URL(STORE_ITEMS_API_URL);
    const input = {
        ids: [{ appid: appId }],
        context: { language: 'japanese', country_code: 'JP' },
        data_request: { include_assets: true },
    }
    url.searchParams.set('input_json', JSON.stringify(input));

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Steam APIのリクエストに失敗: appId=${appId} status=${response.status}`);
    }
    const data: unknown = await response.json();

    if (typeof data !== 'object' || data === null || !('response' in data)) {
        throw new Error(`応答にresponseがない: appId=${appId}`);
    }

    if (typeof data.response !== 'object' || data.response === null || !('store_items' in data.response) || !Array.isArray(data.response.store_items)) {
        throw new Error(`store_itemsが配列ではない: appId=${appId}`);
    }

    const item: unknown = data.response.store_items[0];
    if (
        typeof item !== 'object' || item === null || !('assets' in item) ||
        !('id' in item) || !('name' in item)
    ) {
        throw new Error(`ゲーム情報にassetsがない: appId=${appId}`);
    }

    const assets: unknown = item.assets;
    if (typeof assets !== 'object' || assets === null
        || !('asset_url_format' in assets) || typeof assets.asset_url_format !== 'string'
        || !('library_capsule' in assets) || typeof assets.library_capsule !== 'string') {
        throw new Error(`assetsの画像情報が不正: appId=${appId}`);
    }

    const path = assets.asset_url_format.replace('${FILENAME}', assets.library_capsule);

    const results: StoreGameInfo = {
        appId:appId,
        name: String(item.name),
        imageUrl: STORE_ASSET_BASE_URL + path
    }


    return results;
}
