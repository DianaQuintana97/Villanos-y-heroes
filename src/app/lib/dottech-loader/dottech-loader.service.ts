import { Injectable, signal } from "@angular/core";

@Injectable({
    providedIn: 'root',
})

export class DottechLoaderService {
    #isLoading = signal<boolean>(false);
    isLoading
}