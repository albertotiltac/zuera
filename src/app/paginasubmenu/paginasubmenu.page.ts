import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { NavController } from '@ionic/angular';
import { GlobalService } from 'src/servicios/global.service';
import { MenuService } from 'src/servicios/menu.service';
import { ProgramaService } from 'src/servicios/programa.service';

@Component({
  selector: 'app-paginasubmenu',
  templateUrl: './paginasubmenu.page.html',
  styleUrls: ['./paginasubmenu.page.scss'],
  standalone: false,
})
export class PaginasubmenuPage implements OnInit {
public menup: any;
public submenu:any;
  constructor(private theInAppBrowser: InAppBrowser,private navController: NavController,private router: Router, public menuservice: MenuService, private route: ActivatedRoute, public global: GlobalService) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log(params);
     
      this.menup = params['menu'] ? JSON.parse(params['menu']) : null;
      this.menuservice.allfiltro(192, this.menup.clave).subscribe((data) => {
        this.submenu = data;
      }
      );

    });
  }

  menu(act: any) {
    console.log(act);
    var opcion = act.opcion;
    console.log(opcion);
      if (opcion == 1) {
        ///this.paginacongreso(act);
      } else if (opcion == 2) {
        //this.paginaponentes(act);
      } else if (opcion == 3) {
        this.paginaprograma(act);
      } else if (opcion == 4) {
        //this.paginadocumentos(act);
      } else if (opcion == 5) {
        this.paginalinks(act);
      } else if (opcion == 6) {
        //this.paginaencuesta(act);
      } else if (opcion == 17) {
        //this.paginaencuestacab(act);
      } else if (opcion == 7) {
        //this.paginapreguntas(act);
      } else if (opcion == 8) {
        //this.paginapatrocinadores(act);
      } else if (opcion == 9) {
        //this.paginanotificaciones(act);
      } else if (opcion == 10) {
        this.paginasmenu(act);
      } else if (opcion == 11) {
        this.paginasubmenu(act);
      } else if (opcion == 12) {
        //this.paginachat();
      } else if (opcion == 13) {
        //this.paginanetworking();
      } else if (opcion == 14) {
        //this.paginaasistentes(act);
      } else if (opcion == 15) {
        //this.paginareuniones(act);
      } else if (opcion == 16) {
        //this.chat_pendiente();
      } else if (opcion == 18) {
        //this.paginacomentarios(act);
      } else if (opcion == 0) {
        let url = '';

        // Si es un mapa me construyo un link
        switch (act.tipo) {

          // link
          case 1:
            window.open(act.link, '_system', 'location=yes');
            break;

          // Mapa
          case 2:
            url = "https://www.google.com/maps/?q=" + act.latitud + "," + act.longitud;
            window.open(url, '_system', 'location=yes');
            break;

          // Teléfono
          case 3:
            url = "tel:" + act.link;
            window.open(url, '_system', 'location=yes');
            break;

          // Mail
          case 4:
            url = "mailto:" + act.link;
            window.open(url, '_system', 'location=yes');
            break;

        }
      }
    
  }

  paginasmenu(act: any) {
    console.log('paginasmenu');
    this.router.navigate(['/paginamenu'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        menu: JSON.stringify(act) // si `act` es objeto
      }
    });
  }

  
  paginaprograma(act: any) {
      
    // Navegar usando router y pasando parámetros como queryParams
    this.router.navigate(['/paginaprograma'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        etiquetaselect: act.subopcion,
        menu: JSON.stringify(act)
      }
    });
  }

  paginasubmenu(act: any) {
    console.log('paginasubmenu');
    this.router.navigate(['/paginasubmenu'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        menu: JSON.stringify(act) // si `act` es objeto
      }
    });
  }

  paginalinks(act: any) {
    console.log('links');
    this.router.navigate(['/links'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        menu: JSON.stringify(act) // si `act` es objeto
      }
    });
  }

  goBack() {
    this.navController.back();  // Retrocede a la página anterior
  }

  irlink(link: any) {
    this.theInAppBrowser.create(link, '_blank', 'location=true');
    
  }
}
