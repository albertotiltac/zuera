import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { GlobalService } from 'src/servicios/global.service';
import { ProgramaService } from 'src/servicios/programa.service';

@Component({
  selector: 'app-paginaprograma',
  templateUrl: './paginaprograma.page.html',
  styleUrls: ['./paginaprograma.page.scss'],
  standalone: false,
})
export class PaginaprogramaPage implements OnInit {
  public menu: any;
  public etiquetaseleccionada: any;
  public cadenadia = "";
  public miprogramafiltro: any;
  constructor(private navController: NavController,private router: Router, public programaservice: ProgramaService, private route: ActivatedRoute, public global: GlobalService) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log(params);
      this.etiquetaseleccionada = params['etiquetaselect'];
      this.menu = params['menu'] ? JSON.parse(params['menu']) : null;
      var cadena = this.menu.descripcion_pagina;
      this.carga_programa();

    });
  }

  carga_programa() {
    this.programaservice.all(192).subscribe((data) => {
      console.log(data);
      this.miprogramafiltro = data;
    }
    );
  }

  goBack() {
    this.navController.back();  // Retrocede a la página anterior
  }


  comprueba_dia(x: any) {

    //if (this.menu.opcion_secundaria == 0 || this.menu.opcion_secundaria == null) {


      var date = new Date(x);
      var year = date.getFullYear();
      var month = date.getMonth();
      var day = date.getDate();
      var cadenatemporal = day.toString() + month.toString() + year.toString();

      if (cadenatemporal == this.cadenadia && this.miprogramafiltro.length > 1) {
        return 1
      } else {
        this.cadenadia = cadenatemporal;
        return 0
      }
    /*} else {
      return 1
    }*/

  }

  convierte(x: any) {

    if (x) {
      x = new Date(x.replace(/-/g, "/"));
    }
    return x;
  }
  convierte_hora(x: any) {

    if (x) {
      x = new Date(x.replace(/-/g, "/"));
      return x.getMinutes() + x.getHours();
    } else {
      return 0;
    }
  }
  extrae_dia(x: any) {
    var dias_es = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"];
    var dias_en = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    if (x) {
      x = new Date(x.replace(/-/g, "/"));
      // if (this.congresoactivo.idioma == "es") {
      x = dias_es[x.getUTCDay()];
      /*} else if (this.congresoactivo.idioma == "en") {
        x = dias_en[x.getUTCDay()];
      }*/

    }
    return x;
  }

  extrae_dia2(x: any) {
    var dias_es = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"];
    var dias_en = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    if (x) {
      x = new Date(x.replace(/-/g, "/"));
      x = dias_es[x.getUTCDay()];


    }
    return x;
  }

  mes_fecha(x: any) {
    if (x) {
      var date = new Date(x);
      var year = date.getFullYear();
      var month = date.getMonth();
      var day = date.getDay();
      var meses = new Array("Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic");
      return meses[month];
    } else {
      return '';
    }
  }

  irprograma(x: any) {
    console.log('tienes salas');
    console.log(x);
    this.router.navigate(['/detalleprograma'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        programa: JSON.stringify(x),
        menu: JSON.stringify(this.menu)
      }
    });
  }

}
