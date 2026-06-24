import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { NavController } from '@ionic/angular';
import { GlobalService } from 'src/servicios/global.service';

@Component({
  selector: 'app-paginamenu',
  templateUrl: './paginamenu.page.html',
  styleUrls: ['./paginamenu.page.scss'],
  standalone: false,
})
export class PaginamenuPage implements OnInit {
  congresoactivo: any;
  menu: any;
  constructor(private theInAppBrowser: InAppBrowser,private navController: NavController,private route: ActivatedRoute, public global: GlobalService) {


  }

  ngOnInit() {
    console.log(this.global.estilo_cuerpo());
    this.route.queryParams.subscribe(params => {
      console.log(params);
      this.congresoactivo = params['congresoactivo'];
      this.menu = params['menu'] ? JSON.parse(params['menu']) : null;
      var cadena = this.menu.descripcion_pagina;
      this.global.convierte(this.menu.clavecongreso, this.menu.imagen_pagina).subscribe(data => {
        console.log(data);
        this.menu.imagen_paginan = data[0].imagen;
      });
      if (this.menu.descripcion_pagina) {
        this.menu.descripcion_pagina = cadena.replace(/<a /gi, '<a target="_blank"');
      }
    });
  }

  irlink(link: any) {
    this.theInAppBrowser.create(link, '_blank', 'location=true');
  }

  goBack() {
    this.navController.back();  // Retrocede a la página anterior
  }


}
