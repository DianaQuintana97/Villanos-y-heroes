import { Component, computed, ResourceStatus } from '@angular/core';
import { HeroItemComponent } from "../hero-item/hero-item.component";
import { Hero } from '../../interfaces/hero.interface';
import { HeroPowerstatsChange } from '../../interfaces/hero-powerstats-change';
import { input } from '@angular/core';
import { inject } from '@angular/core';
import { HeroService } from '../../services/hero.service';
import { signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { NEVER } from 'rxjs';
@Component({
  selector: 'app-hero-list',
  imports: [HeroItemComponent],
  template: `
  <div class="flex flex-wrap justify-center gap-4 p-4 max-w-screen-2xl mx-auto">
   @for (hero of heroes(); track hero.id){
      <app-hero-item [hero]="hero" (powerstatsChange)="savePowerstats($event)" (removeHero)= "removeHero($event)"/>
   }@empty{
      <h1> There are not Heroes</h1>
   }
   <!--powerstatsChange definido en hero-item.component.ts-->
   <!-- powerstatsChange savePowerstats definida en hero-list.component.ts-->
   <!-- <app-hero-item [hero]="heroes[0]" (powerstatsChange)="savePowerstats($event)"/> -->
</div>`,
})
export class HeroListComponent {
  heroes = input.required<Hero[]>();//decorador input para recibir datos del componente padre
  // HeroPowerstatsChange definido en hero-powerstats-change.ts con sus parametros hero, powerstat, value
  readonly #heroService = inject(HeroService);
  //señal para almacenar el héroe a eliminar
  #heroToRemoveSignal = signal<Hero>(this.#heroService.defaultHero);
  #heroToUpdateSignal = signal<HeroPowerstatsChange>({hero: this.#heroService.defaultHero, powerstat: 'intelligence' , value: 0});
  heroToRemoveResource = rxResource({
    request: () => this.#heroToRemoveSignal(),
    loader: ({ request: hero }) => this.#heroService.isDefaultHero(hero) ? NEVER : this.#heroService.remove(hero),
  });
  heroToUpdateResource = rxResource({
    request: () => this.#heroToUpdateSignal(),
    loader: ({ request: { hero, powerstat, value } }) => this.#heroService.isDefaultHero(hero) ? NEVER : this.#heroService.updatePowerstat(hero, powerstat, value),
  });

  isHeroToRemoveResourceCompleted = computed(() => !this.#heroService.isDefaultHero(this.#heroToRemoveSignal()) && this.heroToRemoveResource.status() === ResourceStatus.Resolved);
  isHeroToUpdateResourceCompleted = computed(() => this.#heroToUpdateSignal().value !== 0 && this.heroToUpdateResource.status() === ResourceStatus.Resolved);


  //metodo que recibe el evento emitido del componente hijo hero-item
  savePowerstats({ hero, powerstat, value }: HeroPowerstatsChange) {
    this.#heroToUpdateSignal.set({hero, powerstat, value});//dispara la carga del recurso
    /*this.#heroService.updatePowerstat(hero, powerstat, value)
    .pipe(takeUntilDestroyed(this.#destroyRef))
    .subscribe({
      next: () => {
        console.log('Hero powerstat updated successfully');
      },
      error: (error) => {
        console.error('Error updating hero powerstat:', error);
      },
      complete: () => {
        console.log('Update powerstat operation completed.');
      }
    });*/
  }

  removeHero(hero: Hero) {
    this.#heroToRemoveSignal.set(hero);//dispara la carga del recurso
    /*this.#heroService.remove(hro)
    .pipe(takeUntilDestroyed(this.#destroyRef))
    .subscribe({
      next: () => {
        console.log('Hero removed successfully');
      },
      error: (error) => {
        console.error('Error removing hero:', error);
      },
      complete: () => {
        console.log('Remove hero operation completed.');
      } 
    })*/
  }
    
}
