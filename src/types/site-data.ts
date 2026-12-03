export type Game = {
    appId: number
    name: string
    currentPlayers: number
    imageUrl: string
}

export type SiteData = {
    updatedAt: string
    games: Game[]
}