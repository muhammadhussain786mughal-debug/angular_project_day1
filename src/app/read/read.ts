import { afterNextRender, ChangeDetectorRef, Component, signal } from '@angular/core';
import { Service } from '../services/service';
import { studentget } from '../model/student';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-read',
  imports: [RouterLink],
  templateUrl: './read.html',
  styleUrl: './read.css',
})
export class Read {
  student=signal<studentget[]>([]);
  constructor(private app:Service,private cdr:ChangeDetectorRef,private route:Router){
    afterNextRender(()=>{
      this.app.getallstd().subscribe({
        next:(res)=>{
          this.student.set(res);

          console.log(res)
        },
        error:(err)=>{
          console.log(err)
        }
      })
    })
  }

  dlt(id:number){
    this.app.deletestd(id).subscribe({
      next:(res)=>{
        console.log("Response Ok Delete SuccessFully",res)
        this.student.update((updstdarr)=>
          updstdarr.filter((item)=>item.id!==id)
        );
        this.cdr.detectChanges()
      },
      error:(err)=>{
        console.log("Error: ", err)
      }
    })
  }

  
  upd(id:number){
    this.route.navigate([`edit/${id}`]);
    
  }

}
