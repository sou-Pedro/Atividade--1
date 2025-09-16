import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Massa } from './massa/massa';
import { Media } from './media/media';
import { Seguro } from './seguro/seguro';
import { Temperatura } from './temperatura/temperatura';
import { PaginaNaoEncontrada } from './pagina-nao-encontrada/pagina-nao-encontrada';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
{ path: 'home', component: Home },
{ path: 'massa', component: Massa },
{ path: 'media', component: Media },
{ path: 'seguro', component: Seguro },
{ path: 'temperatura', component: Temperatura },


  { path: '**', component: PaginaNaoEncontrada }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
