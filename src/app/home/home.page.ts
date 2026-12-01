import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {  GlobalService } from 'src/servicios/global.service';
import { MenuService } from 'src/servicios/menu.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  items: any[] = [];
  constructor(private router: Router,public menuservice:MenuService,public global:GlobalService) {}
  ngOnInit() {
    console.log('HomePage');
    this.global.altacongresoclave(195).subscribe((data) => {
      console.log(data);
      this.global.congresoglobal = data[0];
      if( data[0].imgcabecera){
        this.global.convierte(195, data[0].imgcabecera).subscribe(data => {
          console.log(data);
          this.global.congresoglobal.imgcabecera = data[0].imagen;
        });

      }
    }
    );
    this.menuservice.allfiltro(195, 0).subscribe((data) => {
      this.items = data;
      console.log(data);
    }
    );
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
        this.paginadocumentos(act);
      } else if (opcion == 5) {
        this.paginalinks(act);
      } else if (opcion == 6) {
        //this.paginaencuesta(act);
      } else if (opcion == 17) {
        //this.paginaencuestacab(act);
      } else if (opcion == 7) {
        //this.paginapreguntas(act);
      } else if (opcion == 8) {
        this.paginapatrocinadores(act);
      } else if (opcion == 9) {
        this.paginanotificaciones(act);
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
        this.paginacomentarios(act);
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

  paginapatrocinadores(act: any) {
    console.log('patrocinadores');
    this.router.navigate(['/patrocinadores'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        menu: JSON.stringify(act) // si `act` es objeto
      }
    });
  }

  paginadocumentos(act:any) {
    this.router.navigate(['/documentos'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        menu: JSON.stringify(act), // si `act` es objeto
        etiquetaselect: act.subopcion,
      }
    });
   
  }

  paginacomentarios(act: any) {
    this.router.navigate(['/comentariosedit'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        menu: JSON.stringify(act) // si `act` es objeto
      }
    });
  }

   paginalinks(act: any) {
    
    this.router.navigate(['/links'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        menu: JSON.stringify(act) // si `act` es objeto
      }
    });
  }

  paginanotificaciones(act: any) {
  
    this.router.navigate(['/paginanotificaciones'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        menu: JSON.stringify(act) // si `act` es objeto
      }
    });
  }



}
