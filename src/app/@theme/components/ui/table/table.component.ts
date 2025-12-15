import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { UserService } from 'src/app/domains/users/services/user.service';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements OnChanges {
  @Input() columnHeaders: string[] = [];
  @Input() data: any[] = [];
  @Output() rowClick = new EventEmitter<any>();
  dataKeys: string[] = [];
  selectedRowIndex: number | null = null;

  constructor(private userService: UserService) {}


  ngOnChanges() {
    if (this.data.length > 0) {
      this.dataKeys = Object.keys(this.data[0]);
    }
  }

  onRowClick(user: any, index: number) {
    this.rowClick.emit(user);
    this.selectedRowIndex = this.selectedRowIndex === index ? null : index;
  }

  clearSelection() {
    this.selectedRowIndex = null;
  }

  getRoleColor(userId: string): string {
    const roles = this.userService.roles[userId];
    if (roles) {
      if ((roles.includes('student'))&&(roles.includes('admin'))) {
        return 'var(--roles-color)';
      }
      if (roles.includes('admin')) {
        return 'var(--admin-color)';
      } 
      if (roles.includes('student')) {
        return 'var(--student-color)';
      }
    }
    return '';  
  }
}