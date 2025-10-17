import { inject, Injectable } from '@angular/core';
import { Hero, PowerStat } from '../interfaces/hero.interface';
import { HeroServiceAbstract } from './hero.service.abstract';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { signal } from '@angular/core';
import { computed } from '@angular/core';
//guardamos lógica reutilizable
@Injectable({
  providedIn: 'root'
})
export class HeroService extends HeroServiceAbstract {
  /**
    Crear una propiedad de heroesSubject privada y readonly que es un BehaviorSubject<Hero[]>
    Crear una propiedad de heroes$ pública y readonly que es un Observable<Hero[]>
 */
//inicializamos heroesSubject con un array vacio
  //readonly #heroesSubject = new BehaviorSubject<Hero[]>([]);
  readonly #heroesSignal = signal<Hero[]>([]);
  //readonly heroes$ = this.#heroesSubject.asObservable();//exponemos el observable para que otros componentes puedan suscribirse a los cambios
  readonly heroes = computed(() => this.#heroesSignal());
  readonly #httpClient = inject(HttpClient);
  //simulamos una base de datos
  //captura la logica de negocio y la comunicacion con el backend (API)
  load(): Observable<{heroes: Hero[], total: number}> {
    return this.#httpClient
    .get<{heroes: Hero[], total: number}>(this.API_ENDPOINT)
    .pipe(
    /**Actualizar el heroesSubjectPropiedad con el resultado de la llamada API. */
    tap(result => this.#heroesSignal.set(result.heroes)),//actualizamos el estado
    //tap(result => this.#heroesSubject.next(result.heroes)),//siteeffect
    catchError((error) => {
      console.error('Error fetching heroes:', error);
      return throwError(() => error)
    })
  );
  }

  add(hero: Hero) {//recibe el heroe emitido del componente hijo hero-new
    return this.#httpClient.post<Hero>(this.API_ENDPOINT, hero).pipe(
    tap(newHero => {
        //const currentHeroes = this.#heroesSubject.getValue();//obtenemos el estado actual
        //this.#heroesSubject.next([...currentHeroes, newHero]);//emitimos el nuevo estado
        this.#heroesSignal.update((currentHeroes)=>[...currentHeroes, newHero]);//emitimos el nuevo estado
      }),
    catchError((error) => {
      console.error('Error fetching heroes:', error);
      return throwError(() => error)
    })
  );
    //this.heroes.push(hero);
  }

  updatePowerstat(hero: Hero, powerstat: PowerStat, value: number): Observable<Hero> {
    const heroToUpdate = {
      ...hero,
      powerstats: {
        ...hero.powerstats,
        [powerstat]: hero.powerstats[powerstat] + value,
      },
    };
    return this.update(heroToUpdate);
  }

  update(heroToUpdate: Hero): Observable<Hero> {
    return this.#httpClient.put<Hero>(`${this.API_ENDPOINT}/${heroToUpdate.id}`, heroToUpdate)
    .pipe(
    tap(updatedHero => {
       /* const currentHeroes = this.#heroesSubject.getValue();//obtenemos el estado actual
        //actualizamos el heroe modificado
        const updatedHeroes = currentHeroes.map((hero) =>
          hero.id === updatedHero.id ? updatedHero : hero
        );
        this.#heroesSubject.next(updatedHeroes);//emitimos el nuevo estado
        */
        this.#heroesSignal.update((currentHeroes) =>
          currentHeroes.map((hero) =>
            hero.id === updatedHero.id ? updatedHero : hero
          )
        );
      }),
      catchError((error) => {
      console.error('Error fetching heroes:', error);
      return throwError(() => error)
    }));
   // this.heroes = this.heroes.map((hero) =>
    //  hero.id === heroToUpdate.id ? heroToUpdate : hero);
  }

  remove(hero : Hero): Observable<void> {
    const { id } = hero;
    return this.#httpClient.delete<void>(`${this.API_ENDPOINT}/${id}`)
    .pipe(
    tap(() => {
       /* const updatedState = this.#heroesSubject
          .getValue()
          .filter((hero) => hero.id !== id);//filtramos el heroe eliminado
        this.#heroesSubject.next(updatedState);//emitimos el nuevo estado
        */
        this.#heroesSignal.update((currentHeroes) =>
          currentHeroes.filter((hero) => hero.id !== id)
        );
      }), 
      catchError((error) => {
      console.error('Error fetching heroes:', error);
      return throwError(() => error)
    }));
    //const index = this.heroes.findIndex((hero) => hero.id === hero.id);
    //if (index !== -1) {
    //  this.heroes.splice(index, 1);
    //}
  }
 
  findAll(): Observable<{ heroes: Hero[], total: number}> {
    //return this.heroes;
    return this.#httpClient
    .get<{heroes: Hero[]; total: number}>(this.API_ENDPOINT)
    .pipe(
      tap(
        //result => this.#heroesSubject.next(result.heroes)
        result => this.#heroesSignal.set(result.heroes)
      ),//actualizamos el estado
      catchError((error) => {
      console.error('Error fetching heroes:', error);
      return throwError(() => error)
    }));
  }

  findOne(id: number): Observable<Hero>  {
    return this.#httpClient.get<Hero>(`${this.API_ENDPOINT}/${id}`).pipe(catchError((error) => {
      console.error('Error fetching heroes:', error);
      return throwError(() => error)
    }));
    //return this.heroes.find((hero) => hero.id === id)! || this.NullHero;
  }


}
