import { afterNextRender, Component, signal } from '@angular/core';
import { Service } from '../services/service';
import { studentget } from '../model/student';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-read',
  imports: [RouterLink],
  templateUrl: './read.html',
  styleUrl: './read.css',
})
export class Read {
  student=signal<studentget[]>([]);
  constructor(private app:Service){
    afterNextRender(()=>{
      this.app.getallstd().subscribe({
        next:(res)=>{
          console.log(res)
        },
        error:(err)=>{
          console.log(err)
        }
      })
    })
  }

}
