import { HeroUpdateComponent } from "../../features/heroes/pages/hero-update/hero-update.component";
import { CanDeactivateFn } from "@angular/router";

export const heroUnsavedChangesGuard: CanDeactivateFn<HeroUpdateComponent>=(
    component
)=> component.canDeactivate()