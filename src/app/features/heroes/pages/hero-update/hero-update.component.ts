import { Router } from '@angular/router';
import { Component, computed, effect, inject, input, numberAttribute, ResourceStatus, signal, viewChild } from '@angular/core';

import { Hero } from '../../interfaces/hero.interface';
import { HeroFormComponent } from '../../componenets/hero-form/hero-form.component';
import { HeroService } from '../../services/hero.service';
import { HeroItemNotFoundComponent } from '../../componenets/hero-item-not-found/hero-item-not-found.component';
import { rxResource } from '@angular/core/rxjs-interop';
import { NEVER } from 'rxjs';
import { HEROES_PAGES } from '../../heroes.routes';
@Component({
  selector: 'app-hero-update',
  imports: [HeroFormComponent, HeroItemNotFoundComponent],
  template: `
@if(isValidHero()){
<div class="flex flex-col items-center bg-[rgb(94,104,255)]">
  <h3 class="text-2xl font-bold text-white">Update an Hero!</h3>
    <app-hero-form #heroForm [hero]="hero()" (sendHero)="updateHero($event)"></app-hero-form>
</div>
}@else{
  <app-hero-item-not-found></app-hero-item-not-found>
}`
})
export class HeroUpdateComponent {
 
  readonly #router = inject(Router);
  readonly #heroService = inject(HeroService);
  readonly id = input(0, {transform: numberAttribute});//id del héroe a actualizar es un input señal
  //para manejar la destrucción automática de suscripciones
  readonly #heroResource = rxResource({
    request: () => this.id(),//reactivo a los cambios de id
    loader: () => this.#heroService.findOne(this.id()),//retorna un observable
  })

readonly hero = computed(() => this.#heroResource.value() ?? this.#heroService.defaultHero);
readonly isValidHero = computed(() => !this.#heroService.isDefaultHero(this.hero()));

readonly heroSignal = signal<Hero>(this.#heroService.defaultHero);//señal para almacenar el héroe a actualizar
readonly #heroToUpdateResource = rxResource({
  request: () => this.heroSignal(),//reactivo a los cambios de heroSignal
  loader: ({request: hero}) => this.#heroService.isDefaultHero(hero) ? NEVER : this.#heroService.update(hero),//retorna un observable
  equal: (hero1, hero2) => hero1.id === hero2.id // Comparar por ID para evitar recargas innecesarias
})
isLoading = this.#heroToUpdateResource.isLoading;
error = this.#heroToUpdateResource.error;
isHeroToUpdateResourseComplete = computed(() => this.#heroToUpdateResource.status() === ResourceStatus.Resolved);

readonly heroFormComponent= viewChild.required<HeroFormComponent>('heroForm');
navegateEffect = effect(() => {
  if(!this.#heroService.isDefaultHero(this.heroSignal()) && this.isHeroToUpdateResourseComplete()){
    this.#router.navigate([HEROES_PAGES.HERO, HEROES_PAGES.HOME]);
  }
});
errorEffect = effect(() => {
  if(this.error()){
    console.error('Error updating hero:', this.error());
  }
});
  //actualiza el heroe y navega a home
  updateHero(hero: Hero) {
    console.log("Updating Hero", hero);
    this.heroSignal.set(hero);//dispara la carga del recurso
  }

  canDeactivate(){
    const component = this.heroFormComponent();
    if(component.isPendingSave()){
      const value = confirm('are you to leave this page} you have unsaved changes.')
      return value;
    }
    return true;
  }
}