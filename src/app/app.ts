import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherPr } from './pages/weather-pr/weather-pr';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,WeatherPr],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


}
