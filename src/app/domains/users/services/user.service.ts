import { Injectable } from "@angular/core";
import { UserRegister } from "../models/user.model";
import { Observable, of } from 'rxjs';
import { News } from "../models/news";

@Injectable({
    providedIn: 'root'
})
export class UserService{
    users: UserRegister[] = [
        {userId: '1', userLogin: 'user1', userPassword: 'root', userEnabled: 'false', userFirstName: 'Иван', userLastName: 'Иванов', userPatronymic: 'Иванович', userCreateDate: '2024-06-05 12:00:00', userBirthday: '2000-06-09'},
        {userId: '2', userLogin: 'user2', userPassword: 'root', userEnabled: 'false', userFirstName: 'Иван', userLastName: 'Иванов', userPatronymic: 'Иванович', userCreateDate: '2024-06-05 12:00:00', userBirthday: '2000-06-09'},
        {userId: '3', userLogin: 'user3', userPassword: 'root', userEnabled: 'false', userFirstName: 'Иван', userLastName: 'Иванов', userPatronymic: 'Иванович', userCreateDate: '2024-06-05 12:00:00', userBirthday: '2000-06-09'}
    ];

    news: News[] = [
        {newsId: 1, newsName: 'news 1', newsDescription: 'description 1', newsEnable: false},
        {newsId: 2, newsName: 'news 2', newsDescription: 'description 2', newsEnable: true},
        {newsId: 3, newsName: 'news 3', newsDescription: 'description 3', newsEnable: false}
    ];

    roles: { [key: string]: string[] } = {
        '1': ['admin', 'student'],
        '2': ['student'],
        '3': ['admin']
    };
    
    constructor() {}
    
    getUserRoles(userId: string | number): Observable<string[]> {
        return of(this.roles[userId] || []);
    }
    
    updateUserRoles(userId: string | number, roles: string[]): Observable<any> {
        this.roles[userId] = roles;
        return of({ roles: this.roles });
    }
}