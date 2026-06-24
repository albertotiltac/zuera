import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { DocumentosService } from 'src/servicios/documentos.service';
import { GlobalService } from 'src/servicios/global.service';
import { ProgramaService } from 'src/servicios/programa.service';

@Component({
  selector: 'app-documentos',
  templateUrl: './documentos.page.html',
  styleUrls: ['./documentos.page.scss'],
  standalone: false,
})
export class DocumentosPage implements OnInit {
  public menu: any;
  public etiquetaseleccionada: any;
  public documentos: any;
  constructor(private navController: NavController,private router: Router, public documentosservice: DocumentosService, private route: ActivatedRoute, public global: GlobalService) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log(params);
      this.etiquetaseleccionada = params['etiquetaselect'];
      this.menu = params['menu'] ? JSON.parse(params['menu']) : null;
      var cadena = this.menu.descripcion_pagina;
      this.cargadocumentos();

    });
  }

  cargadocumentos() {
    console.log('**-*-*-*-*-*-');
    console.log(this.etiquetaseleccionada);
    console.log('*-*-*-*-*-*-*-');
    this.documentosservice.all(192).subscribe((data) => {
      this.documentos = data;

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


}
