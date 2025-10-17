import { Component, computed, ResourceStatus, signal, effect } from '@angular/core';
import { HeroFormComponent } from "../../componenets/hero-form/hero-form.component";
import { Hero } from '../../interfaces/hero.interface';
import { HeroService } from '../../services/hero.service';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { NEVER } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { HEROES_PAGES } from '../../heroes.routes';
@Component({
  selector: 'app-hero-new',
  imports: [HeroFormComponent],
  template: `
  <div class="flex flex-col items-center bg-[cadetblue]">
    <h3 class="text-2xl font-bold mb-4 text-white">Add a New Hero</h3>
    <app-hero-form (sendHero)="addHero($event)"/>
  </div>
  `
})
export class HeroNewComponent {
  readonly #heroService = inject(HeroService);
  readonly #router = inject(Router);
  readonly heroSignal = signal<Hero>(this.#heroService.defaultHero);//señal para almacenar el héroe a agregar
  //Usando rxResource para manejar la adición del héroe basado en la señal reactiva heroSignal
  readonly #heroResource = rxResource({
    request: () => this.heroSignal(),//reactivo a los cambios de heroSignal
    loader: ({request: hero}) => this.#heroService.isDefaultHero(hero) ? NEVER : this.#heroService.add(hero),//retorna un observable
    equal: (hero1, hero2) => hero1.id === hero2.id // Comparar por ID para evitar recargas innecesarias
  });
  
  isLoading = this.#heroResource.isLoading;
  error = this.#heroResource.error;
  isHeroResourseComplete = computed(() => this.#heroResource.status() === ResourceStatus.Resolved);

//Efecto para navegar a home cuando la adición del héroe es exitosa y no es el héroe por defecto
  navigateEffect = effect(() => {
    if(!this.#heroService.isDefaultHero(this.heroSignal()) && this.isHeroResourseComplete()){
      this.#router.navigate([HEROES_PAGES.HERO, HEROES_PAGES.HOME]);
    }
  });
  //Efecto para manejar errores en la adición del héroe
  errorEffect = effect(() => {
    if (this.error()) {
      console.error('Error adding hero:', this.error());
    }
  });

  //Método para manejar el evento sendHero del formulario
  addHero(_hero: Hero) {
    const hero : Hero = {..._hero, id: Math.floor(Math.random() * 10000)+1};//asigno un id aleatorio
    console.log(hero);
    this.heroSignal.set(hero);
    /*this.#heroService.add(hero)
    .pipe(takeUntilDestroyed(this.#destroyRef))
    .subscribe({
      next: (hero) => {
        console.log('Hero added successfully:', hero);
      },
      error: (error) => {
        console.error('Error adding hero:', error);
      },
      complete: () => {
        console.log('Add hero operation completed.');
      }
    });
    this.#router.navigate(['/home']);//redirecciona a home cuando da click en guardar
    */
  }
}
