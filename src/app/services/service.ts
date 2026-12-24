import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { studentget, studentpost } from '../model/student';

@Injectable({
  providedIn: 'root',
})
export class Service
{

  private Url="https://localhost:7054/api/student";
  constructor(private http:HttpClient){}

  student:studentget|null=null;

  getallstd():Observable<studentget[]>{
    return this.http.get<studentget[]>(this.Url)
  }

  poststd(student:studentpost):Observable<any>{
    return this.http.post(this.Url,student,{responseType:"text"});
  }

  deletestd(id:number):Observable<any>{
    return this.http.delete(`${this.Url}/${id}`,{responseType:"text"})
  }

  getstdbyid(id:number):Observable<studentget>{
    return this.http.get<studentget>(`${this.Url}/${id}`)
  }

  updstdbyid(id:number,student:studentpost):Observable<any>{
    return this.http.put<any>(`${this.Url}/${id}`,student);
  }

}
