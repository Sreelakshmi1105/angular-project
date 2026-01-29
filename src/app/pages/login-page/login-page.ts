import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  email: string = ""
  password: string = ""

  user: any = {}


  login() {

    this.user = JSON.parse(sessionStorage.getItem("userDetails") || "")
    if (this.email == this.user.email) {
      if (this.password == this.user.password) {
        alert("login successfull.....")
      }
      else {
        alert("Password Mismatch !")
      }

    } else {
      alert("Invalid User")
    }
  }
}



