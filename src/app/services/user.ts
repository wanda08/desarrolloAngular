import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'https://reqres.in/api/users';

  private headers = {
    headers: {
      'x-api-key': 'free_user_3ENyORUFgDfpjmWTvau9dvRRQKp'
    }
  };

  async getUsers() {

    const response = await axios.get(
      this.apiUrl,
      this.headers
    );

    return response.data.data;
  }

  async createUser(user: any) {

    const response = await axios.post(
      this.apiUrl,
      user,
      this.headers
    );

    return response.data;
  }

  async updateUser(id: number, user: any) {

    const response = await axios.put(
      `${this.apiUrl}/${id}`,
      user,
      this.headers
    );

    return response.data;
  }

  async deleteUser(id: number) {

    await axios.delete(
      `${this.apiUrl}/${id}`,
      this.headers
    );
  }
}