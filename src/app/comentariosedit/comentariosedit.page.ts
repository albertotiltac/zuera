import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { AlertController, NavController } from '@ionic/angular';
import { ComentariosService } from 'src/servicios/comentarios.service';
import { DocumentosService } from 'src/servicios/documentos.service';
import { GlobalService } from 'src/servicios/global.service';
import { Geolocation } from '@capacitor/geolocation';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-comentariosedit',
  templateUrl: './comentariosedit.page.html',
  styleUrls: ['./comentariosedit.page.scss'],
  standalone: false,
})
export class ComentarioseditPage implements OnInit {
  public menu: any;
  public etiquetaseleccionada: any;
  lat: number = 0;
  lon: number = 0;
  total: any;
  ruta_mapa: any;

  public categorias: any;;

  AlertOpts: any;
  AlertOpts2: any;
  AlertOpts3: any;
  AlertOpts4: any;
  //asistentesSeleccionados: Array<string>;
  filtro: any;;
  public asistentesSeleccionados: any = [];
  public preguntasSeleccionados: any = [];
  public asistentes = [];
  public asistentesactivos = [];
  public preguntas = [];
  public preguntasactivos = [];
  public congresoactivo: any;;
  public varfecha: any;
  public varhora: any;
  public varhoraf: any;
  public base64Image: any;
  public base64textString: any;
  public imagen: any;
  public admin = 0;
  accion: any;
  public evento: { clave?: any, descripcion?: '', fechainicio?: any, clavecongreso?: any, coordenadas?: string, imagen?: '', clavedispositivo?: any, clavecategoria?: any, nombre?: any, email?: any, telefono?: any } = {};
  public eventoformateado: { clave?: any, descripcion?: '', fechainicio?: any, clavecongreso?: any, coordenadas?: string, imagen?: '', clavedispositivo?: any, clavecategoria?: any, nombre?: any, email?: any, telefono?: any } = {};

  constructor( public alertCtrl: AlertController, private theInAppBrowser: InAppBrowser, private navController: NavController, private router: Router, public comentariosservice: ComentariosService, private route: ActivatedRoute, public global: GlobalService) { }

  ngOnInit() {
    this.cargacategorias();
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

  async getGeolocation() {
    const position = await Geolocation.getCurrentPosition();
    this.lat = position.coords.latitude;
    this.lon = position.coords.longitude;

    this.ruta_mapa = 'https://maps.google.com/?q=' + this.lat + ',' + this.lon;
    console.log(this.ruta_mapa);
    this.evento.coordenadas = this.ruta_mapa;

  }
  deleteGeolocation() {

    this.lat = 0;
    this.lon = 0;
    this.ruta_mapa = '';
    this.evento.coordenadas = this.ruta_mapa;

  }
  irmapa() {
    //window.open(url, '_system', 'location=yes');
    if (this.global.espwa == true) {
      window.open(this.ruta_mapa, '_system', 'location=yes');
    } else {
      this.theInAppBrowser.create(this.ruta_mapa, '_blank', 'location=true');
    }
  }

  seleccionacategoria(clave: any) {
    this.evento.clavecategoria = clave;
  }

  cargacategorias() {
    console.log('**-*-*-*-*-*-');
    console.log(this.etiquetaseleccionada);
    console.log('*-*-*-*-*-*-*-');
    this.comentariosservice.allcategorias(192).subscribe((data) => {
      this.categorias = data;

    }
    );
  
  }

  agregaevento() {
    console.log('e1');
    if (this.comprueba_campos()) {
      console.log('e2');
      this.evento.imagen = this.imagen;
      this.evento.clavecongreso = 192;
      this.evento.clavedispositivo = this.global.guid;
      this.evento.fechainicio = new Date();
      this.comentariosservice.insert(this.evento).subscribe((data: { clave: any; }[]) => {
        this.evento.clave = data[0].clave;
        if (this.admin == 0) {
          this.envia_comentario(this.evento);

        }

      });

     

    }else{
      console.log('e3');
    this.showAlert();
    }
  }

  async showAlert() {
    console.log('e3');
  
    const alert = await this.alertCtrl.create({
      cssClass: 'messagealert2',
      message: 'El campo descripcion es obligatorio, Introduce también un mail o teléfono',
      buttons: [
        {
          text: 'Aceptar',
        cssClass: 'classok',
          handler: () => {
            console.log('Disagree clicked');
            
          }
        }
      ]
    });
  
    await alert.present();
  }

  async showAlertok() {
    console.log('e3');
  
    const alert = await this.alertCtrl.create({
      cssClass: 'messagealert2',
      message: 'El mensaje ha sido enviado',
      buttons: [
        {
          text: 'Aceptar',
        cssClass: 'classok',
          handler: () => {
            console.log('Disagree clicked');
            
          }
        }
      ]
    });
  
    await alert.present();
    this.navController.back();  // Retrocede a la página anterior
  }

  cerrar() {
    this.navController.back();  // Retrocede a la página anterior
  }
  comprueba_campos() {
    if (this.evento.descripcion && this.evento.descripcion != "") {
      if ((this.evento.telefono && this.evento.telefono != "") || (this.evento.email && this.evento.email != "")) {
        return true;
      } else {
       
       /* let confirm = this.alertCtrl.create({
          cssClass: "messagealert2",

          message: '',
          buttons: [
            {
              text: 'Aceptar',
              cssClass: "classok",
              handler: () => {
                return false;
                console.log('Disagree clicked');
              }
            }
          ]
        });*/
        return false;
      }


    } else {
      return false;
      /*let confirm = this.alertCtrl.create({
        cssClass: "messagealert2",

        message: '',
        buttons: [
          {
            text: 'Aceptar',
            cssClass: "classok",
            handler: () => {
              console.log('Disagree clicked');
            }
          }
        ]
      });*/
    
    }
  }
 

  _handleReaderLoaded(readerEvt: { target: { result: any; }; }) {
    var binaryString = readerEvt.target.result;
    this.base64textString = btoa(binaryString);
    this.imagen = "data:image/jpeg;base64," + this.base64textString;

  }



  handleFileSelect(x:any){

  }


  deletePhoto() {
    let confirm = this.alertCtrl.create({
     cssClass: "messagealert2",
      message: '',
      buttons: [
        {
          text: 'Cancelar',
          cssClass: "classcancel",
          handler: () => {
            console.log('Disagree clicked');
          }
        }, {
          text: 'Aceptar',
          cssClass: "classok",
          handler: () => {
            console.log('Agree clicked');
            this.imagen = "";
            // this.datos_pista.archivo="";
            // this.photos.splice(index, 1);
          }
        }
      ]
    });
   
  }

  async takePhoto() {
    const alert = await this.alertCtrl.create({
      message: 'Selecciona imagen',
      cssClass: "messagealert2",
      buttons: [
        {
          text: 'Camara',
          handler: async () => {
            try {
              const image = await Camera.getPhoto({
                quality: 50,
                resultType: CameraResultType.Base64, // Capture image as base64
                source: CameraSource.Camera, // Use camera for capturing image
                saveToGallery: true, // Save photo to gallery
                correctOrientation: true, // Correct image orientation
              });

              this.base64Image = image.base64String ? "data:image/jpeg;base64," + image.base64String : '';
              this.imagen = this.base64Image;
            } catch (err) {
              console.error('Error using camera', err);
            }
          }
        },
        {
          text: 'Fichero',
          handler: async () => {
            try {
              const image = await Camera.getPhoto({
                quality: 50,
                resultType: CameraResultType.Base64, // Capture image as base64
                source: CameraSource.Photos, // Use photo library
                saveToGallery: true, // Save photo to gallery
                correctOrientation: true, // Correct image orientation
              });

              this.base64Image = image.base64String ? "data:image/jpeg;base64," + image.base64String : '';
              this.imagen = this.base64Image;
            } catch (err) {
              console.error('Error using photo library', err);
            }
          }
        }
      ]
    });

    await alert.present();
  }
  envia_comentario(registro: any) {
    this.comentariosservice.envia_comentario(registro).subscribe((data: any) => {
      this.showAlertok();
      /*let prompt = this.alertCtrl.create({
        cssClass: "messagealert2",
        buttons: [

          {
            text: 'Aceptar',
            cssClass: "classok",
            handler: (data: any) => {


            }
          }
        ]
      });*/
      //prompt.present();
    })
  }

  convierte(x: string) {
    if (x && x != "0000-00-00 00:00:00") {
      //   x = new Date(x.replace(/-/g, "/"));
    }
    return x;
  }
  mes_fecha(x: string | number | Date) {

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

}
