import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { WEATHER_API } from '../../env';
@Injectable({
  providedIn: 'root',
})
export class Weather {
  constructor(private http: HttpClient) { }

  getWeather(city: string) {
    return this.http.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${WEATHER_API}`)
  }

}
