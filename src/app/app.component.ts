import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header.component';
import { UserInput } from './user-input/user-input';
import { InvestmentResults } from './investment-results/investment-results';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, UserInput, InvestmentResults],
  templateUrl: './app.component.html',
  styleUrl: './app.css',
})
export class AppComponent {
  
  
}
