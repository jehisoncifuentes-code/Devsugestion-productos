import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-main-layout',
  standalone : true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet,NgIf],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})

export class MainLayoutComponent {

  title = 'Devsugestion-productos';
  currentYear = new Date().getFullYear();
}
