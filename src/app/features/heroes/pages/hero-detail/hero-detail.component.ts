import { Component, computed, effect, numberAttribute, OnChanges, SimpleChanges } from '@angular/core';
import { HeroItemComponent } from "../../componenets/hero-item/hero-item.component";
import { Hero } from '../../interfaces/hero.interface';
import { HeroService } from '../../services/hero.service';
import { HeroItemNotFoundComponent } from '../../componenets/hero-item-not-found/hero-item-not-found.component';
import { inject, input, signal } from '@angular/core';
import { DestroyRef } from '@angular/core';
import { rxResource, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { heroResolver } from '../../guards/hero.resolver';
@Component({
  selector: 'app-hero-detail',
  imports: [HeroItemComponent, HeroItemNotFoundComponent],
  template: `
  @if(hero()){
  <app-hero-item [hero]="hero()"></app-hero-item>
  }@else{
  <app-hero-item-not-found></app-hero-item-not-found>
  }`,
})

export class HeroDetailComponent{
  id=input(0,{transform: numberAttribute});
  readonly #heroService = inject(HeroService);

  //Usando rxResource para manejar la carga del héroe basado en el id reactivo
  readonly #heroResolver = rxResource({
    request: () => this.id(),//reactivo a los cambios de id
    loader: () => this.#heroService.findOne(this.id()),//retorna un observable
  });
  //Señal computada que devuelve el héroe o NullHero si no se encuentra
  hero = computed(() => this.#heroResolver.value() ?? this.#heroService.NullHero);
  /*constructor(private destroyRef: DestroyRef) {
    //CADA VEZ QUE CAMBIA id, SE VUELVE A EJECUTAR EL EFECTO
    //SUSCRIBIRSE AL OBSERVABLE Y ACTUALIZAR LA SEÑAL hero
    //EJECUTARLO UNA SOLA VEZ
    effect(() => {
      this.#heroService.findOne(this.id()).pipe(
        takeUntilDestroyed(destroyRef)
      ).subscribe({
        //Si el héroe no existe, se emite NullHero
        next: (_hero) => this.hero.set(_hero)
      });
    });
  }*/
  
}
