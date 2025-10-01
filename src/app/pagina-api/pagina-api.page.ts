import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pagina-api',
  templateUrl: './pagina-api.page.html',
  styleUrls: ['./pagina-api.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class PaginaApiPage implements OnInit {
  public posts: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts').subscribe(data => {
      this.posts = data;
    });
  }
}