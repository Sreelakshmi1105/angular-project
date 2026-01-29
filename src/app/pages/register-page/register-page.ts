import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register-page',
  imports: [FormsModule],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage {

//*2 way data binding
user:any={
username:"",
email:"",
password:""
}



register(){
if(this.user.username && this.user.email && this.user.password){

alert("registraion successfully............")
sessionStorage.setItem('userDetails',JSON.stringify(this.user))

}else{
alert("please fill the form")

}
}

}
