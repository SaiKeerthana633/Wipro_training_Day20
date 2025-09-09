import { Component, input, signal } from '@angular/core';
import { NgModel } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('BindingDemo');
  name:string="sai";
  age:number=25;

title1 ="property Binding Demo";
classType="tect-danger";
company="Wipro Technology";
images="images"

//for Property BInding

btnheight=100;
btnwidth=100;

addProduct()
{
  console.log("product added successfully")
}
firstname="sai";
}