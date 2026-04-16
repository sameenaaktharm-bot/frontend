import { NgForOf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone:true,
  imports: [ReactiveFormsModule, NgForOf],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  accountForm:FormGroup;

  categories=['FISH','DOGS','REPTILES','CATS','BIRDS'];
  language=['English','Japnese'];

  constructor(private fb:FormBuilder){
    this.accountForm=this.fb.group({
      userInfo:this.fb.group({
        userId:["",Validators.required],
        password:["",Validators.required],
        repeatedPassword:["",Validators.required]
      }),

      accountInfo:this.fb.group({
        firstName:[""],
        lastName:[""],
        email:["",Validators.email],
        phone:[""],
        address:this.fb.group({
          address1:[""],
          address2:[""],
          city:[""],
          state:[""],
          zip:[""],
          country:[""]
        })
      }),

      profileInfo:this.fb.group({
        language:['English'],
        favouriteCategory:['FISH'],
        enableMyList:[false],
        enableMyBanner:[false]
      })
    })
  }

  onSubmit(){

  }
}
