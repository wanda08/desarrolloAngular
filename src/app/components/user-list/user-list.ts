import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserService } from '../../services/user';
import { UserFormComponent } from '../user-form/user-form';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, UserFormComponent],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css']
})
export class UserListComponent implements OnInit {

  users: any[] = [];

  selectedUser: any = {
    first_name: '',
    last_name: '',
    email: ''
  };

  editMode = false;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  async loadUsers() {

    this.users = await this.userService.getUsers();
  }

  async saveUser(user: any) {

    if (this.editMode) {

      await this.userService.updateUser(
        this.selectedUser.id,
        user
      );

      const index = this.users.findIndex(
        u => u.id === this.selectedUser.id
      );

      this.users[index] = {
        ...this.selectedUser,
        ...user
      };

      this.editMode = false;

      this.selectedUser = {
        first_name: '',
        last_name: '',
        email: ''
      };
    }
  }

  editUser(user: any) {

    this.selectedUser = { ...user };

    this.editMode = true;
  }

  async deleteUser(id: number) {

    await this.userService.deleteUser(id);

    this.users = this.users.filter(
      user => user.id !== id
    );
  }

 async refreshUsers() {

  this.users = await this.userService.getUsers();

  this.editMode = false;

  this.selectedUser = {
    first_name: '',
    last_name: '',
    email: ''
  };
}


}