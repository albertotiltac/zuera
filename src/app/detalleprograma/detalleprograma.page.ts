import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { GlobalService } from 'src/servicios/global.service';
import { ProgramaService } from 'src/servicios/programa.service';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
@Component({
  selector: 'app-detalleprograma',
  templateUrl: './detalleprograma.page.html',
  styleUrls: ['./detalleprograma.page.scss'],
  standalone: false,
})
export class DetalleprogramaPage implements OnInit {
  public evento: any;
  public menu: any;
   public sala_descripcion: any;
  constructor(private theInAppBrowser: InAppBrowser,private navController: NavController,private router: Router,public programaservice: ProgramaService, private route: ActivatedRoute,public global:GlobalService) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log(params);
     
      this.evento = params['programa'] ? JSON.parse(params['programa']) : null;
      this.menu = params['menu'] ? JSON.parse(params['menu']) : null;
      console.log(this.evento);
      this.cargasala();

    });
  }

  irlink(link: any) {
    this.theInAppBrowser.create(link, '_blank', 'location=true');
    
  }

  cargasala() {
    if (this.evento.clavesala > 0) {
      this.global.detalle_sala(this.evento.clavesala).subscribe(data => {
        this.sala_descripcion = data[0].descripcion;
      })
    } else {
      this.sala_descripcion = '';
    }

  }

  convierte(x:any) {

    if (x) {
      x = new Date(x.replace(/-/g, "/"));
    }
    return x;
  }
  convierte_hora(x:any) {

    if (x) {
      x = new Date(x.replace(/-/g, "/"));
      return x.getMinutes() + x.getHours();
    } else {
      return 0;
    }
  }
  extrae_dia(x:any) {
    var dias_es = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"];
    var dias_en = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    if (x) {
      x = new Date(x.replace(/-/g, "/"));
      
        x = dias_es[x.getUTCDay()];
     

    }
    return x;
  }

  mes_fecha(x:any) {

    if (x) {
      var date = new Date(x);
      var year = date.getFullYear();
      var month = date.getMonth();
      var day = date.getDay();
      if (this.global.congresoglobal.idioma == 'es') {
        var meses = new Array("Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic");
      } else {
        var meses = new Array("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
      }

      return meses[month];
    } else {
      return '';
    }

  }

  goBack() {
    this.navController.back();  // Retrocede a la página anterior
  }


}
