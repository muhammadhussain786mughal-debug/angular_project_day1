import { ChangeDetectorRef, Component } from '@angular/core';
import { Service } from '../services/service';
import { studentpost } from '../model/student';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create',
  imports: [FormsModule, RouterLink,CommonModule],
  templateUrl: './create.html',
  styleUrl: './create.css',
})
export class Create {
  errors:any={};
  std:studentpost={
    name:"",
    email:"",
    age:0
  }
  constructor(private app:Service,private cdr:ChangeDetectorRef){}
  submitdata(){
    this.app.poststd(this.std).subscribe({
      next:(res)=>{
        console.log("Submit Successfully!",res)
        this.std={
           name:"",
           email:"",
           age:0
        }
        this.errors={}
        this.cdr.detectChanges();
      },
      error:(err)=>{
        console.log("Error: ",err)
        this.errors=err.error.errors;
        this.cdr.detectChanges();
      }
    })
  }
}
