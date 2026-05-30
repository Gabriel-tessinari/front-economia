import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../environments/environment";
import { DividaDetalhe } from "./divida-detalhe.model";

@Injectable({
  providedIn: "root",
})
export class DividasService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrlBff}/devedores-resumo`;

  getResumoDividas(): Observable<DividaDetalhe[]> {
    return this.http.get<DividaDetalhe[]>(this.apiUrl);
  }
}
