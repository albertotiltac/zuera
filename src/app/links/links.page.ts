import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { NavController } from '@ionic/angular';
import { DocumentosService } from 'src/servicios/documentos.service';
import { GlobalService } from 'src/servicios/global.service';
import { LinksService } from 'src/servicios/links.service';

@Component({
  selector: 'app-links',
  templateUrl: './links.page.html',
  styleUrls: ['./links.page.scss'],
  standalone: false,
})
export class LinksPage implements OnInit {

 public menu: any;
   public etiquetaseleccionada: any;
   public mislinks: any;
   constructor(private theInAppBrowser: InAppBrowser,private navController: NavController,private router: Router, public linksservice: LinksService, private route: ActivatedRoute, public global: GlobalService) { }
 
   ngOnInit() {
     this.route.queryParams.subscribe(params => {
       console.log(params);
       this.etiquetaseleccionada = params['etiquetaselect'];
       this.menu = params['menu'] ? JSON.parse(params['menu']) : null;
       var cadena = this.menu.descripcion_pagina;
       this.cargalinks();
 
     });
   }
 
   cargalinks() {
     console.log('**-*-*-*-*-*-');
     console.log(this.etiquetaseleccionada);
     console.log('*-*-*-*-*-*-*-');
     this.linksservice.all(192).subscribe((data) => {
       this.mislinks = data;
 
     }
     );
     /*if((this.etiquetaseleccionada!=null&&this.etiquetaseleccionada!='') || this.etiquetaseleccionada>0 ){
       this.documentosprovider.alletiqueta(this.congresoactivo.clave,this.etiquetaseleccionada).subscribe(data => {
         
         this.documentos = data;
         this.documentosactivos = this.documentos;
         this.misdocumentosfiltro=this.documentos;
         this.misdocumentos=this.documentos;
       })
     }else{
  
       this.documentosprovider.all(this.congresoactivo.clave).subscribe(data => {
          this.documentos = data;
         this.documentosactivos = this.documentos;
         this.misdocumentosfiltro=this.documentos;
         this.misdocumentos=this.documentos;
       })
     }*/
 
   }
 
   irdocumento(x: any) {
     this.router.navigate(['/pdfviewer'], {
       queryParams: { menu: JSON.stringify(this.menu), documento: JSON.stringify(x) }
 
     });
   }
 
   loadData(event: any) {
     setTimeout(() => {
       // Lógica para cargar más datos
       event.target.complete();
     }, 1000);
   }
 
   goBack() {
     this.navController.back();  // Retrocede a la página anterior
   }

   irlink(link:any) {
    let url = '';
   // Si es un mapa me construyo un link
    switch (link.tipo) {

      // link
      case 1:
        window.open(link.link, '_system', 'location=yes');
        break;
        // window.open(link.link, '_system', 'location=yes');
        /*if(this.global.espwa==true){
          window.open(link.link, '_system', 'location=yes');
        }else{
          this.theInAppBrowser.create(link.link, '_blank', 'location=true');
        }*/
     

        break;

      // Mapa
      case 2:
        url = "https://www.google.com/maps/?q=" + link.latitud + "," + link.longitud;
        //window.open(url, '_system', 'location=yes');
          this.theInAppBrowser.create(url, '_blank', 'location=true');
       
     
       

        break;

      // Teléfono
      case 3:
        url = "tel:" + link.link;
        // window.open(url, '_system', 'location=yes');
        window.open(url, '_system')
        break;

      // Mail
      case 4:
        url = "mailto:" + link.link;
       
          this.theInAppBrowser.create(url, '_system');
       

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
