///definicion de la interfaz Hero 
export interface Hero {
    id: number;
    name: string;
    image: string;
    powerstats: PowerStats;
    alignment: alignments;
}
//definicion de la interfaz PowerStats
export interface PowerStats {
    intelligence: number;
    strength: number;
    speed: number;
    durability: number;
    power: number;
    combat: number;
}
//tipo que representa las claves de PowerStats
export type PowerStat = keyof PowerStats;
//tipo que representa las alineaciones posibles
export type alignments = "good" | "bad";