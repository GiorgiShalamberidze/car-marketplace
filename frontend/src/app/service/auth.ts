import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  constructor(private http: HttpClient) { }

  //auth/register ავტომატურად გადამისამართდება localhost:3000-ზე პროქსის დახმარებით
  register() {
    return this.http.post('/auth/register', userData)
  }
}
