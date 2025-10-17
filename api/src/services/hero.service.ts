import { autoInjectable } from 'tsyringe'
import { Hero } from '../interface/hero.interface';
import { heroes } from '../heroes-db-lite';
//inyectable para que pueda ser inyectado en otros servicios o controladores
@autoInjectable()
export class HeroService {
    #fakeID = 1000;
    #heroes: Hero[] = heroes;//base de datos en memoria

    //metodos para manejar los heroes

    //obtiene todos los heroes con paginacion
    findAll(page: number, limit: number): { heroes: Hero[], total: number } {
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        const paginatedHeroes = this.#heroes.slice(startIndex, endIndex);
        return {
            heroes: paginatedHeroes,
            total: this.#heroes.length
        };
    }

    find(id: string | number): Hero {
        const ID = this.#convertID(id);
        return this.#heroes.find((hero) => hero.id === ID) || {} as Hero;
    }

    add(hero: Hero): Hero {
        this.#fakeID++;
        hero.id = hero.id ?? this.#fakeID; //asigna un ID unico si no tiene
        this.#heroes = [hero, ...this.#heroes];//agrega el nuevo heroe al inicio
        return hero;
    }

    delete(id: number): void {
        //const ID = this.#convertID(id);
        //this.#heroes = this.#heroes.filter((hero) => hero.id !== ID);
        const hero = this.#find(id);
        if(this.#isNull(hero)){
            throw new Error('Hero not found');
        }
        this.#heroes = this.#heroes.filter((h) => h.id !== id);
    }

    #find(id: number): Hero {
        return this.#heroes.find((hero) => hero.id === id) || {} as Hero;
    }

    #isNull(hero: Hero): boolean {
        return Object.keys(hero).length === 0;
    }

    update(id: number, updatedHero: Hero | Partial<Hero>): Hero | undefined {
        const ID = this.#convertID(id);
        let updatedHeroResult: Hero | undefined;
        this.#heroes = this.#heroes.map(hero => {
            if (hero.id === ID) {
                updatedHeroResult = { ...hero, ...updatedHero };
                return updatedHeroResult;
            } else {
                return hero;
            }
        });
        return updatedHeroResult;
    }

    #convertID(id: string | number): number {
        return (typeof id === 'string') ? parseInt(id, 10) : id;
    }

}