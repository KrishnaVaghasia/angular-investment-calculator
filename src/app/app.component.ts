import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header.component";
import { UserInput } from "./user-input/user-input";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, UserInput],
  templateUrl: './app.component.html',
  styleUrl: './app.css'
})
export class AppComponent {
  protected readonly title = signal('angular-investment-calculator');
}
