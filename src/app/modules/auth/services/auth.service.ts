import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  getUsers() {
    return this.http.get('https://fakestoreapi.com/users');
  }

  addUser(data: any) {
    return this.http.post('https://fakestoreapi.com/users', data);
  }

  updateUser(id: number, data: any) {
    return this.http.put(`https://fakestoreapi.com/users/${id}`, data);
  }

  deleteUser(id: number) {
    return this.http.delete(`https://fakestoreapi.com/users/${id}`);
  }
}
