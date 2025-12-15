import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent implements OnInit{
  a: number = 7;
  b: number = 8;
  operation: number = this.a + this.b * this.a
  ngOnInit(): void {
    console.log(this.operation)
  }
} 