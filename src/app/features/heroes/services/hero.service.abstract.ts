import { Hero, PowerStat } from '../interfaces/hero.interface';
import { Observable } from 'rxjs';

export abstract class HeroServiceAbstract {
    protected readonly API_ENDPOINT = 'http://localhost:9000/heroes';

    readonly NullHero: Hero = {
        id: Math.floor(Math.random() * 1000) + 1000,
        name: "NoName",
        image: "./assets/no-image.png",
        alignment: "bad",
        powerstats: {
            intelligence: -1,
            strength: -1,
            speed: -1,
            durability: -1,
            power: -1,
            combat: -1
        }
    }

    readonly defaultHero: Hero = {
        id: Math.floor(Math.random() * 1000) + 1000,
        name: 'Joker',
        image: 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/370-joker.jpg',
        alignment: "bad",
        powerstats: {
            intelligence: 100,
            strength: 100,
            speed: 10,
            durability: 100,
            power: 100,
            combat: 90,
        },
    }

    abstract load(): Observable<{heroes: Hero[], total: number}>;
    abstract add(hero: Hero): Observable<Hero>;
    abstract update(heroToUpdate: Hero): Observable<Hero>;
    abstract remove(hero: Hero): Observable<void>;
    abstract findAll(params?: {page: number, limit: number}): Observable<{heroes: Hero[], total: number}>;
    abstract findOne(id: number): Observable<Hero>;
    abstract updatePowerstat(hero: Hero, powerstat: PowerStat, value: number): Observable<Hero>;



    isDefaultHero(hero: Hero): boolean {
        return hero.id === this.defaultHero.id;
    }

    isNullHero(hero: Hero): boolean {
        return hero.id === this.NullHero.id;
    }

}