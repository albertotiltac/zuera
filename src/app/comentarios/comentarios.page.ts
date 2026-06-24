import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { DocumentosService } from 'src/servicios/documentos.service';
import { GlobalService } from 'src/servicios/global.service';

@Component({
  selector: 'app-comentarios',
  templateUrl: './comentarios.page.html',
  styleUrls: ['./comentarios.page.scss'],
  standalone: false,
})
export class ComentariosPage implements OnInit {
  public menu: any;
  public etiquetaseleccionada: any;
  constructor(private navController: NavController,private router: Router, public documentosservice: DocumentosService, private route: ActivatedRoute, public global: GlobalService) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log(params);
      this.etiquetaseleccionada = params['etiquetaselect'];
      this.menu = params['menu'] ? JSON.parse(params['menu']) : null;
      var cadena = this.menu.descripcion_pagina;
    

    });
  }

  goBack() {
    this.navController.back();  // Retrocede a la página anterior
  }

}
