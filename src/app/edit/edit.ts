import { ChangeDetectorRef, Component } from '@angular/core';
import { studentget, studentpost } from '../model/student';
import { Service } from '../services/service';
import { ActivatedRoute, Route } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit',
  imports: [FormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css',
})
export class Edit {
  constructor(private app:Service,private route:ActivatedRoute,private cdr:ChangeDetectorRef){}
  student:studentget|null=null;
  name:string="";
  email:string="";
  age:number=0;
  ngOnInit(){
    let id=Number(this.route.snapshot.paramMap.get(("id")));
    this.app.getstdbyid(id).subscribe({
      next:(Response)=>{
        console.log("Student Data",Response);
        this.student=Response;
        this.name=this.student.name;
        this.email=this.student.email;
        this.age=this.student.age;
        this.cdr.markForCheck();
      },
      error:(err)=>{
        console.log("Error",err)
      }
    })
  }
  updstudent(){
        let id=Number(this.route.snapshot.paramMap.get(("id")));
        let stds:studentpost={
          name:this.name,
          email:this.email,
          age:this.age,
        }
    this.app.updstdbyid(id,stds).subscribe({
      next:(res)=>{
        console.log("Update_Succesfully",res)
      },
      error:(err)=>{
        console.log("error",err)
      }
    })
  }
}
