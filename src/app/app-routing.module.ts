import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'paginamenu',
    loadChildren: () => import('./paginamenu/paginamenu.module').then( m => m.PaginamenuPageModule)
  },
  {
    path: 'paginaprograma',
    loadChildren: () => import('./paginaprograma/paginaprograma.module').then( m => m.PaginaprogramaPageModule)
  },
  {
    path: 'detalleprograma',
    loadChildren: () => import('./detalleprograma/detalleprograma.module').then( m => m.DetalleprogramaPageModule)
  },
  {
    path: 'paginasubmenu',
    loadChildren: () => import('./paginasubmenu/paginasubmenu.module').then( m => m.PaginasubmenuPageModule)
  },
  {
    path: 'patrocinadores',
    loadChildren: () => import('./patrocinadores/patrocinadores.module').then( m => m.PatrocinadoresPageModule)
  },
  {
    path: 'patrocinadordetalle',
    loadChildren: () => import('./patrocinadordetalle/patrocinadordetalle.module').then( m => m.PatrocinadordetallePageModule)
  },
  {
    path: 'documentos',
    loadChildren: () => import('./documentos/documentos.module').then( m => m.DocumentosPageModule)
  },
  {
    path: 'pdfviewer',
    loadChildren: () => import('./pdfviewer/pdfviewer.module').then( m => m.PdfviewerPageModule)
  },
  {
    path: 'links',
    loadChildren: () => import('./links/links.module').then( m => m.LinksPageModule)
  },
  {
    path: 'comentarios',
    loadChildren: () => import('./comentarios/comentarios.module').then( m => m.ComentariosPageModule)
  },
  {
    path: 'comentariosedit',
    loadChildren: () => import('./comentariosedit/comentariosedit.module').then( m => m.ComentarioseditPageModule)
  },
  {
    path: 'paginalinks',
    loadChildren: () => import('./paginalinks/paginalinks.module').then( m => m.PaginalinksPageModule)
  },
  {
    path: 'paginanotificaciones',
    loadChildren: () => import('./paginanotificaciones/paginanotificaciones.module').then( m => m.PaginanotificacionesPageModule)
  },
  {
    path: 'detallenotificacion',
    loadChildren: () => import('./detallenotificacion/detallenotificacion.module').then( m => m.DetallenotificacionPageModule)
  },
 
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
