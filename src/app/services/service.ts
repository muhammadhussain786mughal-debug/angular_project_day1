import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { studentget } from '../model/student';

@Injectable({
  providedIn: 'root',
})
export class Service
{

  private Url="https://localhost:7054/api/student";
  constructor(private http:HttpClient){}

  getallstd():Observable<studentget[]>{
    return this.http.get<studentget[]>(this.Url)
  }

}
