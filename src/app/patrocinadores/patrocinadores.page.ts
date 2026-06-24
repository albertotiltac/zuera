import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { GlobalService } from 'src/servicios/global.service';
import { PatrocinadoresService } from 'src/servicios/patrocinadores.service';
import { ProgramaService } from 'src/servicios/programa.service';

@Component({
  selector: 'app-patrocinadores',
  templateUrl: './patrocinadores.page.html',
  styleUrls: ['./patrocinadores.page.scss'],
  standalone: false,
})
export class PatrocinadoresPage implements OnInit {
public menu: any;
public mispatrocinadores: any;
  constructor(private navController: NavController,private router: Router, public patrocinadoresservice: PatrocinadoresService, private route: ActivatedRoute, public global: GlobalService) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log(params);
      this.menu = params['menu'] ? JSON.parse(params['menu']) : null;
      this.carga_patrocinadores();

    });
  }

  carga_patrocinadores() {
    this.patrocinadoresservice.all(192).subscribe((data) => {
      console.log(data);
      this.mispatrocinadores = data;
    }
    );
  }

  irpatrocinador(x: any) {
    this.router.navigate(['/patrocinadordetalle'], {
      queryParams: {
        congresoactivo: this.global.congresoglobal,
        patrocinador: JSON.stringify(x),
        menu: JSON.stringify(this.menu)
      }
    });
   // this.router.navigate(['/patrocinador'], { queryParams: { patrocinador: JSON.stringify(x) } });
  }

  goBack() {
    this.navController.back();  // Retrocede a la página anterior
  }
}
