import { Injectable } from '@angular/core';
import { MenuItem } from '../models/menu.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  menuItems: MenuItem[] = [
    {
      idItem: 1,
      itemName: 'Главная',
      itemLink: 'mainPage',
      iconTypeId: 1,
      icon: null,
      itemOrder: 1,
      parentItem: null,
      showSubMenu: false,
      subMenuItems: []
    },
    {
      idItem: 3,
      itemName: 'Мониторинг',
      itemLink: 'NULL',
      iconTypeId: 1,
      icon: null,
      itemOrder: null,
      parentItem: 5,
      showSubMenu: false,
      subMenuItems: []
    },
    {
      idItem: 5,
      itemName: 'Dashboard',
      itemLink: 'dashboard',
      iconTypeId: 1,
      icon: '<svg class="menuIcon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M120-520v-320h320v320H120Zm0 400v-320h320v320H120Zm400-400v-320h320v320H520Zm0 400v-320h320v320H520ZM200-600h160v-160H200v160Zm400 0h160v-160H600v160Zm0 400h160v-160H600v160Zm-400 0h160v-160H200v160Zm400-400Zm0 240Zm-240 0Zm0-240Z"/></svg>',
      itemOrder: 3,
      parentItem: 1,
      showSubMenu: false,
      subMenuItems: []
    },
    {
      idItem: 7,
      itemName: 'Админ Панель',
      itemLink: 'administration',
      iconTypeId: 2,
      icon: null,
      itemOrder: 4,
      parentItem: null,
      showSubMenu: false,
      subMenuItems: []
    },
    {
      idItem: 8,
      itemName: 'Пользователи',
      itemLink: 'administration/users',
      iconTypeId: 1,
      icon: '<svg class="menuIcon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M40-160v-112q0-34 17.5-62.5T104-378q62-31 126-46.5T360-440q66 0 130 15.5T616-378q29 15 46.5 43.5T680-272v112H40Zm720 0v-120q0-44-24.5-84.5T666-434q51 6 96 20.5t84 35.5q36 20 55 44.5t19 53.5v120H760ZM360-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47Zm400-160q0 66-47 113t-113 47q-11 0-28-2.5t-28-5.5q27-32 41.5-71t14.5-81q0-42-14.5-81T544-792q14-5 28-6.5t28-1.5q66 0 113 47t47 113ZM120-240h480v-32q0-11-5.5-20T580-306q-54-27-109-40.5T360-360q-56 0-111 13.5T140-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T440-640q0-33-23.5-56.5T360-720q-33 0-56.5 23.5T280-640q0 33 23.5 56.5T360-560Zm0 320Zm0-400Z"/></svg>',
      itemOrder: 1,
      parentItem: 7,
      showSubMenu: false,
      subMenuItems: []
    },
    {
      idItem: 10,
      itemName: 'Statistics',
      itemLink: 'statistics',
      iconTypeId: 1,
      icon: '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M120-120v-80l80-80v160h-80Zm160 0v-240l80-80v320h-80Zm160 0v-320l80 81v239h-80Zm160 0v-239l80-80v319h-80Zm160 0v-400l80-80v480h-80ZM120-327v-113l280-280 160 160 280-280v113L560-447 400-607 120-327Z"/></svg>',
      itemOrder: 3,
      parentItem: 1,
      showSubMenu: false,
      subMenuItems: []
    },
    {
      idItem: 20,
      itemName: 'Общая',
      itemLink: 'NULL',
      iconTypeId: 1,
      icon: null,
      itemOrder: null,
      parentItem: 10,
      showSubMenu: false,
      subMenuItems: []
    },
    {
      idItem: 20,
      itemName: 'По проекту',
      itemLink: 'mainPage/statistics/project',
      iconTypeId: 1,
      icon: null,
      itemOrder: null,
      parentItem: 10,
      showSubMenu: false,
      subMenuItems: []
    },
    {
      idItem: 21,
      itemName: 'Новости',
      itemLink: 'administration/news',
      iconTypeId: 1,
      icon: '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M160-120q-33 0-56.5-23.5T80-200v-640l67 67 66-67 67 67 67-67 66 67 67-67 67 67 66-67 67 67 67-67 66 67 67-67v640q0 33-23.5 56.5T800-120H160Zm0-80h280v-240H160v240Zm360 0h280v-80H520v80Zm0-160h280v-80H520v80ZM160-520h640v-120H160v120Z"/></svg>',
      itemOrder: null,
      parentItem: 7,
      showSubMenu: false,
      subMenuItems: []
    }
  ];
  private currentItemSubject = new BehaviorSubject<MenuItem>(this.menuItems[0]);
  currentItem$ = this.currentItemSubject.asObservable();
  constructor() { }
  getParentItems(): MenuItem[] {
    return this.menuItems.filter(item => item.parentItem === null);
  }
  
  getChildrenItems(selectedItem: MenuItem): MenuItem[] {
    return this.menuItems.filter(subItem => subItem.parentItem === selectedItem.idItem);
  }
  
  // Обновляем currentItemSubject.
  setCurrentItem(item: MenuItem): void {
    this.currentItemSubject.next(item);
  }
}
