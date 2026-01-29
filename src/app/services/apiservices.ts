import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservices {

  baseUrl:string="https://jsonplaceholder.typicode.com/users";
  constructor(private http:HttpClient) {}

  getProductsAPI(){
    return this.http.get(this.baseUrl)
  }
}
