import { Component } from '@angular/core';
import { HeroListComponent } from '../../componenets/hero-list/hero-list.component';
import { HeroService } from '../../services/hero.service';
import { inject } from '@angular/core';
import { rxResource, takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home',
  imports: [HeroListComponent],
  template: `
  <!--heroes$ es un observable -->
  <!--@let heroes = heroes$ | async;-->
  @if(heroes()){
    <app-hero-list [heroes]="heroes()"></app-hero-list>
  }
  `, 
})
//estaba en app.component.ts
export class HomeComponent {
  readonly #heroService = inject(HeroService);
  //readonly #destroyRef = inject(DestroyRef);
  //heroes$ = this.#heroService.heroes$;//observable
  heroes = this.#heroService.heroes;//signal como propiedad computada
  //rxResource para manejar estados de carga, error y datos, hace tambien desuscripcion automatica
  heroesResourse = rxResource({
    loader: () => this.#heroService.load(),
  })
}
  

