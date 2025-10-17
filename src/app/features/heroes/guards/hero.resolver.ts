import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { HeroService } from '../services/hero.service';
import { Hero } from '../interfaces/hero.interface';    
//resolver para precargar datos antes de activar una ruta
//ResolveFn: función que se ejecuta antes de activar una ruta para obtener datos necesarios
//ActivatedRouteSnapshot: representa el estado de la ruta en un momento específico, incluyendo parámetros y datos asociados

    //inyecta el servicio HeroService y llama al método findOne con el id de la ruta
    //retornado como número return inject(HeroService).findOne(parseInt(route.paramMap.get('id')!, 10));

export const heroResolver: ResolveFn<Hero> = (route: ActivatedRouteSnapshot) => inject(HeroService).findOne(parseInt(route.paramMap.get('id')!, 10));