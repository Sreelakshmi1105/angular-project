import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  imports: [],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {

  todos:any=[
    {
    "userId": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
  },
  {
    "userId": 1,
    "id": 2,
    "title": "quis ut nam facilis et officia qui",
    "completed": false
  },
  {
    "userId": 1,
    "id": 3,
    "title": "fugiat veniam minus",
    "completed": false
  },
  {
    "userId": 1,
    "id": 4,
    "title": "et porro tempora",
    "completed": true
  },
  {
    "userId": 1,
    "id": 5,
    "title": "laboriosam mollitia et enim quasi adipisci quia provident illum",
    "completed": false
  }
  ]
  isStatus:boolean=true

//dependemcy injection- constructor(access specifier var:classname)
constructor(private route:Router){}

//*stringinterploation
dataBinding: string="Angular Basics"
version:Number=20

//*property binding
imageURL:string="https://res.infoq.com/news/2024/01/angular-17-new-branding/en/headerimage/header-1704652449727.jpg"

//** event binding */
btnclick(){
// alert("please register")
this.route.navigateByUrl('/login')
}

getDetails(event:any){
console.log(event.target.value);
}

getName(name:any){
console.log(name.value);

}
}




