import { HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { TokenStorageService } from "../services/token-storage.service";
//conjunto de interceptores 
export function tokenInterceptor (req: HttpRequest<unknown>, next: HttpHandlerFn){
    const tokenStorageService = inject(TokenStorageService)
    if(tokenStorageService.token){
        req= req.clone({
            headers: req.headers.set(
                'Autorization',
                `Bearer ${tokenStorageService.token}`
            )
        });
    }
    return next(req);
}