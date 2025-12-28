import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { Navbar } from './pages/navbar/navbar';
import { Sidebar } from './pages/sidebar/sidebar';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('front-end-platforme-sante');
  ngOnInit(): void {
    initFlowbite();
  }
}
