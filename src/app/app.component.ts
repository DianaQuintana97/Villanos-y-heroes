import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./shared/components/header/header.component";
import { FooterComponent } from "./shared/components/footer/footer.component";
//layaout con header, footer y router-outlet
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],//la clase en hero-list.component.ts y hero-new.component.ts
  template: `<div class="grid min-h-screen grid-rows-[auto_1fr_auto] max-w-screen-2xl justify-between mx-auto pt-4">
              <app-header class="col-span-3"/>
              <router-outlet/>
              <app-footer class="col-span-3" />
            </div>`
              ,
})
export class AppComponent {
  title = 'angular-workShop';
  //inyectar el servicio que sea solo de lectura
  
}
