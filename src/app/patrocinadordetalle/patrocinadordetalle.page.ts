import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { NavController } from '@ionic/angular';
import { GlobalService } from 'src/servicios/global.service';
import { PatrocinadoresService } from 'src/servicios/patrocinadores.service';

@Component({
  selector: 'app-patrocinadordetalle',
  templateUrl: './patrocinadordetalle.page.html',
  styleUrls: ['./patrocinadordetalle.page.scss'],  
  standalone: false,
})
export class PatrocinadordetallePage implements OnInit {

  constructor(private theInAppBrowser: InAppBrowser,private navController: NavController,private router: Router, public patrocinadoresservice: PatrocinadoresService, private route: ActivatedRoute, public global: GlobalService) { }
public menu: any;
public patrocinador: any;
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log(params);
      this.menu = params['menu'] ? JSON.parse(params['menu']) : null;
      this.patrocinador = params['patrocinador'] ? JSON.parse(params['patrocinador']) : null;

    });
  }

  goBack() {
    this.navController.back();  // Retrocede a la página anterior
  }

  irlink(tipo:any, link:any) {
    let url = '';

    // Si es un mapa me construyo un link
    switch (tipo) {

      // link
      case 1:
        // window.open(link, '_system', 'location=yes');
        // esta es la palabra a buscar
        let termino = "http";
        // para buscar la palabra hacemos
        let posicion = link.indexOf(termino);
        if (posicion !== -1){                 
        }else{
          link="http://"+link;
        }
         
        this.theInAppBrowser.create(link, '_blank', 'location=true');
       // if (this.global.espwa == true) {
          //window.open(link, '_system', 'location=yes');
        /*} else {
          
        }*/
        break;

      // Teléfono
      case 3:
        url = "tel:" + link;
        window.open(url, '_system')
        // window.open(url, '_system', 'location=yes');
        break;

      // Mail
      case 4:
        url = "mailto:" + link;
        this.theInAppBrowser.create(link, '_blank', 'location=true');
       /* if (this.platform.is('ios')) {
          this.theInAppBrowser.create(url, '_system');
        } else {*/
          window.open(url, '_system', 'location=yes');
        //}
        //window.open(url, '_system', 'location=yes');
        break;

    }
    /*
    if (link.tipo == 2) {
      let url = '';
      url = "https://www.google.com/maps/?q=" + link.longitud + "," + link.latitud;
      window.open(url, '_system', 'location=yes');
    } else {
 
    }*/
  }

}
