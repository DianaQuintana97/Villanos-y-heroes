import { UrlMatchResult, UrlSegment } from "@angular/router";
//UrlMatcher Función personalizada para definir cómo una URL encaja con una ruta.
export function heroIdMatcher(urlSegments: UrlSegment[]): UrlMatchResult| null{
    if(!urlSegments[0].path.match(/^\d+$/)){
        return null;
    }
    return{
        consumed: urlSegments,
        posParams: {
            id: new UrlSegment(urlSegments[0].path, {})
        }
    }
}