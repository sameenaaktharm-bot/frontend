import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [FormsModule, NgIf, RouterLink],
  templateUrl:'./login.html',
  styleUrl: './login.css',
})
export class Login {
  username:string="";
  password:string="";

  onSubmit(){
    
  }
  
}
