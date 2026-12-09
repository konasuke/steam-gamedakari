export type Game = {
  appId: number;
  name: string;
  currentPlayers: number;
  imageUrl: string;
  finalPrice: number;
  discountPct: number;
};

export type SiteData = {
  updatedAt: string;
  games: Game[];
};
