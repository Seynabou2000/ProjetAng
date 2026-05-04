import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

compteur :number=0;
 incrementer(){
   this.compteur++;
 }


}
