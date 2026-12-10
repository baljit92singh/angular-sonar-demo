import { Component, inject, OnInit } from '@angular/core';
import { User } from '../../models/user';
import { UserService } from '../../services/user';

@Component({
  imports: [],
  selector: 'app-user-list',
  styleUrl: './user-list.scss',
  templateUrl: './user-list.html',
})
export class UserList  implements OnInit {

  private userService = inject(UserService);

  users: User[] = [];

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (response) => {
        this.users = response;
      },
      error: (error) => {
        console.error('Failed to load users', error);
      }
    });
  }
}
