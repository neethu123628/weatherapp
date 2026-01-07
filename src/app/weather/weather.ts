import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { WeatherService } from '../services/weather'

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.html',
  styleUrls: ['./weather.css']
})
export class WeatherComponent {

  city = ''
  weatherData: any
  errorMsg = ''

  constructor(private weatherService: WeatherService) {}

  searchWeather() {
    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data
        this.errorMsg = ''
      },
      error: () => {
        this.errorMsg = 'City not found!'
        this.weatherData = null
      }
    })
  }
}
