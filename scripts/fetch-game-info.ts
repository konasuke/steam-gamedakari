import { STORE_ITEMS_API_URL, STORE_ASSET_BASE_URL } from './const.ts';

export type StoreGameInfo = {
  appId: number;
  name: string;
  imageUrl: string;
  finalPrice: number;
  discountPct: number;
};

// セール情報を取得
function getPriceInfo(options: unknown): { finalPrice: number; discountPct: number } {
  const result = { finalPrice: 0, discountPct: 0 };

  if (!Array.isArray(options)) return result;
  const first: unknown = options[0];
  if (first === null || typeof first !== 'object') return result;

  // 現在の価格を取得
  if ('final_price_in_cents' in first && typeof first.final_price_in_cents === 'string') {
    result.finalPrice = Number(first.final_price_in_cents) / 100;
  }
  // 割引率を取得
  if ('discount_pct' in first && typeof first.discount_pct === 'number') {
    result.discountPct = first.discount_pct;
  }
  return result;
}

export async function fetchStoreGameInfo(appId: number): Promise<StoreGameInfo> {
  const url = new URL(STORE_ITEMS_API_URL);
  const input = {
    ids: [{ appid: appId }],
    context: { language: 'japanese', country_code: 'JP' },
    data_request: { include_assets: true, include_all_purchase_options: true },
  };
  url.searchParams.set('input_json', JSON.stringify(input));

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Steam APIのリクエストに失敗: appId=${appId} status=${response.status}`);
  }

  const data: unknown = await response.json();
  if (typeof data !== 'object' || data === null || !('response' in data)) {
    throw new Error(`応答にresponseがない: appId=${appId}`);
  }

  if (
    typeof data.response !== 'object' ||
    data.response === null ||
    !('store_items' in data.response) ||
    !Array.isArray(data.response.store_items)
  ) {
    throw new Error(`store_itemsが配列ではない: appId=${appId}`);
  }

  const item: unknown = data.response.store_items[0];

  if (
    typeof item !== 'object' ||
    item === null ||
    !('assets' in item) ||
    !('purchase_options' in item) ||
    !('id' in item) ||
    !('name' in item)
  ) {
    throw new Error(`ゲーム情報にassetsがない: appId=${appId}`);
  }

  // セール情報を取得
  const purchaseOption = getPriceInfo(item.purchase_options);

  // 画像を取得
  const assets: unknown = item.assets;
  let path: string = '';
  if (
    typeof assets === 'object' &&
    assets !== null &&
    'asset_url_format' in assets &&
    typeof assets.asset_url_format === 'string' &&
    'library_capsule' in assets &&
    typeof assets.library_capsule === 'string'
  ) {
    path = assets.asset_url_format.replace('${FILENAME}', assets.library_capsule);
  }

  const results: StoreGameInfo = {
    appId: appId,
    name: String(item.name),
    imageUrl: path !== '' ? STORE_ASSET_BASE_URL + path : '',
    finalPrice: purchaseOption.finalPrice,
    discountPct: purchaseOption.discountPct,
  };

  return results;
}
