import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Housinglocation} from "../housinglocation";
import { RouterModule} from "@angular/router";

@Component({
  selector: 'app-housing-location',
  standalone: true,
  imports: [CommonModule,RouterModule],
  template: `
    <section class="listing">
      
      <img class="listing-photo" [src]="housingLocation.photo"
      alt="Photo of {{housingLocation.name}}"/>
      
      <h2 class="listing-heading">{{housingLocation.name}}</h2>
      
      <p class="listing-location">{{housingLocation.city}},{{housingLocation.state}}</p>
      
      <a [routerLink]="['/details', housingLocation.id]">Learn More</a>
    </section>
  `,
  styleUrls: ['./housing-location.component.css']
})
export class HousingLocationComponent {
  //En nuestro componente de localizaciones de casas, tenemos un input con el que trabajar
  //en este caso, la interfaz de housing location, donde se definen los datos y tipos que tendrá
  //cada objeto housingLocation
  @Input() housingLocation!:Housinglocation;

}
