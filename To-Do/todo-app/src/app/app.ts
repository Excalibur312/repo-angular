import { Component  } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotDefteri } from './not-defteri/not-defteri';
 

@Component({
  selector: 'app-root',
  imports: [FormsModule, NotDefteri],
  template: `
  <h1> ToDo App  </h1>

 
<head>
  <meta charset="UTF-8">
  <title>ToDo List</title>

  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body {
      background: #f4f6f8;
      font-family: 'Inter', sans-serif;
      display: flex;
      justify-content: center;
      padding-top: 50px;
    }
    .todo-container {
      background: white;
      padding: 30px;
      border-radius: 16px;
      width: 100%;
      max-width: 500px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.08);
    }
    h1 {
      text-align: center;
      margin-bottom: 20px;
      color: #333;
    }
    .input-group {
      display: flex;
      margin-bottom: 20px;
    }
    .input-group input {
      flex: 1;
      padding: 10px 15px;
      border: 1px solid #ccc;
      border-radius: 8px;
      font-size: 16px;
      outline: none;
    }
    .input-group button {
      margin-left: 10px;
      padding: 10px 20px;
      background-color: #4caf50;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.3s;
    }
    .input-group button:hover {
      background-color: #45a049;
    }
    ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 10px;
      border-bottom: 1px solid #eee;
    }
    li.completed span {
      text-decoration: line-through;
      color: #888;
    }
    li span {
      flex: 1;
      margin-left: 10px;
    }
    li button {
      background: none;
      border: none;
      color: #e53935;
      cursor: pointer;
      font-size: 14px;
    }
    li button:hover {
      text-decoration: underline;
    }
  </style>
</head>
<body>
<button class="button" (click)="show()"> Notları Göster</button>
  <div class="todo-container">
    <h1>📝 ToDo List </h1>
 
 @if(!isUpdateWorkFormActive){    <div class="input-group">
      <input type="text" [(ngModel)]="work" placeholder="Bir görev yazın..." />
      <button (click)="save()">Ekle</button>
      
    </div>}
  @else{  <div class="input-group">
      <input type="text" [(ngModel)]="updatework" placeholder="Güncelle..." />
      <button (click)="update()">Güncelle</button>
      
    </div>}
 
    <ul>
        @for(missions of todo; track missions){
      <li>
    {{missions}} 
    @if(!isUpdateWorkFormActive){   
       <button (click)="delete($index)">Sil</button>
    <button (click)="get($index)">Update</button>
  }

      </li>
      }
       
      <li class="completed">
        <input type="checkbox" checked />
        <span>Mail'leri kontrol et</span>
        <button>Sil</button>
      </li>
    </ul>
  </div>
  @if(isActiveNotlar)
    {<div class="todo-container">
 <app-not-defteri></app-not-defteri>
  </div>}
  
</body>

  `
})
export class App {
   work: string = "";
   updatework: string = "";
  todo: string[] =[];
  updateIndex: number = 0;
  isUpdateWorkFormActive : boolean =false ;
  isActiveNotlar: boolean = true;
   save(){

    this.todo.push(this.work);
}
delete(index: number){

  this.todo.splice(index, 1);
}
get(index:number){
  this.updateIndex = index;
 this.updatework = this.todo[index]
 this.isUpdateWorkFormActive= true;
}
 

update(){
  this.todo[this.updateIndex] = this.updatework;
  this.isUpdateWorkFormActive = false;
}

show(){
  this.isActiveNotlar = ! this.isActiveNotlar;
}
}
