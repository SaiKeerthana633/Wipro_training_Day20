import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
  
})
export class App {
  protected readonly title = signal('PracticeDivective_demo');

    name1='Ramesh';
    name2='suresh';
    name3='somesh';
 
    dae1 =new Date(1998,8,12);
      dae2=new Date(1989,8,11);
     dae3=new Date(1998,8,6);
     showfunction(){
      const myButton=document.getElementById('myButton');
      let myMAp=new Map<string,Number>();
      myMAp.set("money1",324);
      myMAp.set("money2",455678);
      myMAp.set("money3",4657980);
      for(const value of myMAp.values()){
        if(value.valueOf()>=45667){
           myButton.style.backgroudColor='green';
            return value;
        }
        else{
          return value;
           myButton.style.backgroudColor='red'
        }
      }
     }
  }