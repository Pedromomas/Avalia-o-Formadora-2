import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular'; // <-- A falta disso causa a tela branca

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: true,
  imports: [IonicModule] // <-- Esta linha é a correção
})
export class SobrePage implements OnInit {
  constructor() { }
  ngOnInit() { }
}