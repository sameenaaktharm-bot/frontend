import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Herosection } from "../herosection/herosection";
import { Login } from '../login/login';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [Navbar, Herosection],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  
}
