import { Component, inject } from '@angular/core';
import { Weather } from '../../services/weather';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weather-pr',
  imports: [FormsModule, CommonModule],
  templateUrl: './weather-pr.html',
  styleUrl: './weather-pr.css',
})
export class WeatherPr {

  weatherData: any = null

  city: string = ""
  weatherService = inject(Weather)

  convertToCelsius(kelvin: number): string {
    if (!kelvin) return '';
    return (kelvin - 273.15).toFixed(1);
  }


  getCityWeather() {
    this.weatherService.getWeather(this.city).subscribe({
      next: (res) => {
        this.weatherData = res
        console.log('Weather Data:', this.weatherData)
        this.city = ""
      }

    })

  }

}
