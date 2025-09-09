import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  template:
    `'Hello {{name}}'

    //using if condition
    <div *ngIf="showmessage"> 
    <p>Welcome </p>
    </div>
    <div>

    //table
    <table>
  @for (f of data; track f.name) {
    <tr>
      <td>{{ f.name }}</td>
    </tr>
  }
  @empty {
    <tr>
      <td>No data available</td>
    </tr>
  }"
</table>
</div>


//switch case usage
<div class="status-wrapped">
@switch(status)
     {
   @case('pending'){
   <p>status:Pending Approval</p>}
   @case('approved'){
   <p>status:Approval</p>}
   @case('rejected'){
   <p>status:Rejected</p>}
   @default{
   <p>status:Unknown</p>}
   }
   </div>


///company details Display
   <p>Company Name: {{ companyName | uppercase }}</p>  
<p>Purchase Date: {{ purchaseDate | date:'fullDate' }}</p>
<p>Total Amount: {{ totalAmount | currency:'USD':'symbol':'1.2-2' }}</p>
<p>Discount Rate: {{ discountRate | percent:'1.2-2' }}</p>
<p>Note: {{ note | slice:0:30 }}...</p>   
<p>Product ID: {{ productDetails.id }}</p>
<p>Product Name: {{ productDetails.name }}</p>  
<p>Product Specs: {{ productDetails.specs | json }}</p>`,

   styles: [ "h1 {color : cyan; background-color: black; text-align: center;}"
  ]
})
export class App {
  protected readonly title = signal('directive_Demo');
  name:string="directives Demo";
  showmessage:Boolean=true;
data=[

         {name:"sai"}

  ];
  status='approved';
  companyName = 'acme technologies';

  purchaseDate = new Date(2025, 7, 9);

  totalAmount = 12345.678;

  discountRate = 0.15;

  note = 'This is a limited-time offer for premium customers only.';

  productDetails = { id: 101, name: 'Laptop', specs: { ram: '16GB', cpu: 'i7' } };

}
