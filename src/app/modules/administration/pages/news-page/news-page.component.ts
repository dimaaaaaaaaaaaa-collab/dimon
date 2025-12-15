import { Component } from '@angular/core';
import { UserService } from 'src/app/domains/users/services/user.service';
import { News } from 'src/app/domains/users/models/news';

@Component({
  selector: 'app-news-page',
  templateUrl: './news-page.component.html',
  styleUrls: ['./news-page.component.css']
})
export class NewsPageComponent {
  news: News[] = this.userService.news;
  constructor(private userService: UserService) {}
}
