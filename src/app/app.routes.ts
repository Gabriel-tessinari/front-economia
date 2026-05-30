import { Routes } from "@angular/router";
import { Dividas } from "./paginas/dividas/dividas";

export const routes: Routes = [
  { path: "", redirectTo: "dividas", pathMatch: "full" },
  { path: "dividas", component: Dividas },
];
