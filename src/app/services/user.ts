import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Service()
export class UserService  {


    private http = inject(HttpClient);

    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(
            'https://jsonplaceholder.typicode.com/users'
        );
    }
}
