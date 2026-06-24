import { Component, OnInit } from '@angular/core';
import { c } from '@angular/core/navigation_types.d-u4EOrrdZ';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router, ActivatedRoute } from '@angular/router';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { NavController } from '@ionic/angular';
import { GlobalService } from 'src/servicios/global.service';
import { ProgramaService } from 'src/servicios/programa.service';

@Component({
  selector: 'app-pdfviewer',
  templateUrl: './pdfviewer.page.html',
  styleUrls: ['./pdfviewer.page.scss'],
  standalone: false,
})
export class PdfviewerPage implements OnInit {
  documento: any;
  pathdoc:any;
  public menu:any;
  public imagen1:any;
  public imagen2:any;
  public imagen3:any;
  video: any = {
    url: ''
};
trustedVideoUrl: SafeResourceUrl | null = null;
  constructor(private theInAppBrowser: InAppBrowser,private navController: NavController,private domSanitizer: DomSanitizer,private router: Router,public programaservice: ProgramaService, private route: ActivatedRoute,public global:GlobalService) {
    this.trustedVideoUrl = null; 
   }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log(params);
     
      this.documento = params['documento'] ? JSON.parse(params['documento']) : null;
      this.menu = params['menu'] ? JSON.parse(params['menu']) : null;
      console.log(this.documento);
      if (this.documento.imagen1) {
        this.global.convierte(this.documento.clavecongreso, this.documento.imagen1).subscribe(data => {
          console.log(data);
          this.imagen1 = data[0].imagen;
       })
     }
     if (this.documento.imagen2) {
       this.global.convierte(this.documento.clavecongreso, this.documento.imagen2).subscribe(data => {
 
         this.imagen2 = data[0].imagen;
       })
     }
     if (this.documento.imagen3) {
       this.global.convierte(this.documento.clavecongreso, this.documento.imagen3).subscribe(data => {
 
         this.imagen3 = data[0].imagen;
       })
     }
   

    });
  }


  downloadAndOpenPdf(numdoc:any) {

    let vardoc = '';

    switch (numdoc) {
      case 1:
         vardoc = this.global.ruta + this.documento.clavecongreso +'/'+ this.documento.documento1;
        
         break;
      case 2:
      vardoc = this.global.ruta + this.documento.clavecongreso +'/'+ this.documento.imagen1;
        
         break;
      case 3:
      vardoc = this.global.ruta + this.documento.clavecongreso +'/'+ this.documento.imagen2;
         
         break;
      case 4:
      vardoc = this.global.ruta + this.documento.clavecongreso +'/'+ this.documento.imagen3;
        
         break;
    }

    let path = null;
    var options = {
      title: 'pepe',
      documentView: {
        closeLabel: 'Cerrar'
      },
      navigationView: {
        closeLabel: 'Volver'
      },
      email: {
        enabled: true
      },
      print: {
        enabled: true
      },
      openWith: {
        enabled: true
      },
      bookmarks: {
        enabled: false
      },
      search: {
        enabled: false
      },
      autoClose: {
        onPause: true
      }
    }


    
 
     // alert('no ios');
    
        
        //  alert(1);
          window.open(vardoc, '_blank', 'location=yes');
        //  alert(2);
       // this.theInAppBrowser.create(vardoc, '_blank', 'EnableViewPortScale=yes');
  }

  goBack() {
    this.navController.back();  // Retrocede a la página anterior
  }


  ionViewWillEnter(): void {
    this.trustedVideoUrl = this.domSanitizer.bypassSecurityTrustResourceUrl('https://www.youtube.com/embed/'+this.documento.video);
}      
}
