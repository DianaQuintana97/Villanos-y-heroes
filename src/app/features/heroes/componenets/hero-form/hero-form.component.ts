import { Component, computed, input, output, signal, Signal } from '@angular/core';
import { inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Hero } from '../../interfaces/hero.interface';
import { heroNameValidator } from '../../validators/hero-name.validators';
import { TitleCasePipe } from '@angular/common';
import { HeroService } from '../../services/hero.service';
//ReactiveFormsModule: módulo que permite trabajar con formularios de manera reactiva
@Component({
  selector: 'app-hero-form',
  imports: [ReactiveFormsModule, TitleCasePipe],//permite trabajar con formularios de manera reactiva, es decir, controlando su estructura, estado y validaciones desde el componente en lugar de la plantilla.
  templateUrl: './hero-form.component.html',
  styleUrl: './hero-form.component.scss'
})
export class HeroFormComponent {
  readonly #heroService = inject(HeroService);
  add = output<Hero>({alias: 'sendHero'});//decorador output para emitir eventos al componente padre
  hero = input<Hero>(this.#heroService.defaultHero);//decorador input para recibir datos del componente padre
  readonly #formBuilder = inject(FormBuilder);//inyecta el servicio FormBuilder directamente en una propiedad privada de la clase, sin usar constructor. Te permite crear formularios reactivos (FormGroup, FormControl) de forma más limpia y moderna 
  message="";//mensaje de error
  textButton = computed(() => this.#heroService.isDefaultHero(this.hero()) ? 'Create' : 'Update');//texto del botón dinámico según si es un heroe nuevo o existente
  //coincidencia con los campos del formulario en hero-new.component.html
  //sIGNAL PARA QUE SEA REACTIVO
  //signal: es una variable reactiva que notifica automáticamente a la vista cuando su valor cambia, permitiendo actualizaciones eficientes y automáticas en la interfaz de usuario.
  heroForm: Signal<FormGroup> =  computed(() => this.#formBuilder.group({//crea un formulario reactivo llamado heroForm usando el servicio FormBuilder
    name: [this.hero().name, Validators.required, heroNameValidator],//el valor inicial y la validacion
    image: [this.hero().image],
    alignment: [this.hero().alignment],
    powerstats: this.#formBuilder.group({//grupo anidado
      intelligence: [this.hero().powerstats.intelligence, [Validators.required,Validators.min(1),Validators.max(100)]],
      strength: [this.hero().powerstats.strength,[Validators.required,Validators.min(1),Validators.max(100)]],
      speed: [this.hero().powerstats.speed, [Validators.required,Validators.min(1),Validators.max(100)]],
      durability: [this.hero().powerstats.durability, [Validators.required,Validators.min(1),Validators.max(100)]],
      power: [this.hero().powerstats.power, [Validators.required,Validators.min(1),Validators.max(100)]],
      combat: [this.hero().powerstats.combat, [Validators.required,Validators.min(1),Validators.max(100)]],  
    })
  })
);

  powerstatsArr = ['intelligence', 'strength', 'speed', 'durability', 'power', 'combat'];
  addHero() {
    if (this.heroForm().invalid) {
      this.message = "El formulario no es válido,corrige y reenvia el fomulario";
    }else{
      const hero: Hero = {
        id: this.hero().id,//mantener el mismo id
        ...this.heroForm().value, //spread operator para copiar todas las propiedades del formulario
        powerstats: {...this.heroForm().value.powerstats}  //desestructuración para asegurar que powerstats es un objeto independiente
      };
      console.log("Creado heroe: ",hero);
      this.isSubmitted.set(true);
      this.add.emit(hero);//emitir el evento al componente padre
    }
  }
  isSubmitted = signal(false);
  isPendingSave = computed(()=> !this.isSubmitted() && this.heroForm().dirty); //computed 
}
