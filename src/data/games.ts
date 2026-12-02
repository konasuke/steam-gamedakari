export type Game = {
    id: string
    name: string
    currentPlayers: number
}


export const games: Game[] = [
    {
        id: 'sf6',
        name: 'Street Fighter 6',
        currentPlayers: 123456,
    },
    {
        id: 'tekken8',
        name: '鉄拳8',
        currentPlayers: 10000,
    }
]