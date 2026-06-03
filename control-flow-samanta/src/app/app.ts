import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Producto{
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  usuarioLogueado: boolean = true;
  busqueda: string = "";
  categorias: string = "selecccione categoria";

  productos: Producto[] = [
    {id: 1, nombre: "libro", precio: 3000, categoria: "lectura"},
    {id: 2, nombre: "manzana", precio: 1500, categoria: "frutas"},
    {id: 3, nombre: "tele", precio: 50000, categoria: "electronica"},
    {id: 4, nombre: "agua", precio: 4000, categoria: "bebidas"},
  ]


  login(){
    this.usuarioLogueado = true;
  }

  logout(){
    this.usuarioLogueado = false;
  }

  vaciarLista(){
    this.productos = [];
  }

  get productoF(): Producto[] {
     if (!this.busqueda.trim()){
      return this.productos;
     }
     return this.productos.filter(p => p.nombre.toLowerCase().includes(this.busqueda.toLowerCase()));
  }

}
