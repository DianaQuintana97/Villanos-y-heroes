import { AUTH_PAGES } from "../../features/auth/auth.routes";
import { Router } from "@angular/router";
import { inject } from "@angular/core";
import { TokenStorageService } from "../services/token-storage.service";
import { CanActivateFn } from "@angular/router";

export const authGuard: CanActivateFn = () => {
    const router = inject(Router);
    const service = inject(TokenStorageService);
    
    return(
        service.islogin()?? router.navigate([AUTH_PAGES.AUTH, AUTH_PAGES.LOGIN])

    );

}