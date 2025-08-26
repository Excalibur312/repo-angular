// app.component.ts
import { Component, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import * as L from 'leaflet';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="weather-app">
      <h1>Weather App</h1>

      <div class="search-container">
        <input [(ngModel)]="city" placeholder="Şehir girin..." />
        <button (click)="getWeather()">Hava Durumunu Getir</button>
      </div>

      <div id="map"></div>

      <div *ngIf="weather" class="weather-info">
        <h2>Hava Durumu</h2>
        <p><strong>Şehir:</strong> {{ weather.location.name }}</p>
        <p><strong>Ülke:</strong> {{ weather.location.country }}</p>
        <p><strong>Sıcaklık:</strong> {{ weather.current.temp_c }} °C</p>
        <p><strong>Durum:</strong> {{ weather.current.condition.text }}</p>
        <img [src]="weather.current.condition.icon" alt="hava durumu" />
      </div>

      <div *ngIf="error" class="error">
        {{ error }}
      </div>
    </div>
  `,
  styles: [`
    .weather-app {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      font-family: Arial, sans-serif;
      background-color: red;
    }

    h1 {
      text-align: center;
      color: #333;

    }

    .search-container {
      text-align: center;
      margin-bottom: 20px;
      
    }

    input {
      padding: 10px;
      margin-right: 10px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 16px;
    }

    button {
      padding: 10px 20px;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
    }

    button:hover {
      background-color: #0056b3;
    }

    .weather-info {
      background-color: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      margin-top: 20px;
    }

    .weather-info h2 {
      margin-top: 0;
      color: #333;
    }

    .weather-info p {
      margin: 10px 0;
      font-size: 16px;
    }

    .weather-info img {
      vertical-align: middle;
    }

    .error {
      color: red;
      text-align: center;
      margin-top: 20px;
      font-size: 16px;
    }

    #map {
      height: 400px;
      width: 100%;
      margin: 20px 0;
      border: 1px solid #ccc;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      z-index: 1;
    }
  `]
})
export class App implements AfterViewInit {
  city = 'Istanbul';
  weather: any;
  error = '';
  private apiKey = 'a1fbb5658d1845a88ae120050252207';
  private map: L.Map | undefined;

  constructor(private http: HttpClient) {}

  ngAfterViewInit(): void {
    // Harita container'ının hazır olmasını bekle
    setTimeout(() => {
      this.initializeMap();
    }, 100);
  }

  private initializeMap(): void {
    // Leaflet ikon problemi için düzeltme
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });

    // Haritayı başlat
    this.map = L.map('map', {
      center: [39.0, 32.85], // Türkiye merkezli
      zoom: 6,
      zoomControl: true,
      scrollWheelZoom: true
    });

    // Harita katmanını ekle
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18
    }).addTo(this.map);

    // Harita yüklendikten sonra boyutları ayarla
    setTimeout(() => {
      this.map?.invalidateSize();
    }, 200);

    // Harita tıklama olayı
    this.map.on('click', (e: any) => {
      const lat = e.latlng.lat;
      const lon = e.latlng.lng;

      // Koordinatlardan şehir ismi al (Nominatim API kullan)
      const reverseUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`;
      
      this.http.get<any>(reverseUrl).subscribe({
        next: (res) => {
          // Sadece il (state/province) bilgisini al
          const cityName = res.address?.state || 
                          res.address?.province || 
                          res.address?.city ||
                          'Bilinmeyen İl';
          this.city = cityName;
          this.getWeather();
        },
        error: (err) => {
          console.error('Konum bilgisi alınamadı:', err);
          this.error = 'Konum bilgisi alınamadı.';
        }
      });
    });

    // İlk yükleme
    this.getWeather();
  }

  getWeather() {
    if (!this.city.trim()) {
      this.error = 'Lütfen bir şehir adı girin.';
      return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${this.apiKey}&q=${this.city}&aqi=no`;

    this.http.get(url).subscribe({
      next: (data: any) => {
        this.weather = data;
        this.error = '';
        
        // Haritada konumu göster
        if (this.map && data.location) {
          const lat = data.location.lat;
          const lon = data.location.lon;
          
          // Haritayı konuma odakla
          this.map.setView([lat, lon], 10);
          
          // Mevcut marker'ları temizle
          this.map.eachLayer((layer) => {
            if (layer instanceof L.Marker) {
              this.map?.removeLayer(layer);
            }
          });
          
          // Yeni marker ekle
          L.marker([lat, lon])
            .addTo(this.map)
            .bindPopup(`
              <strong>${data.location.name}</strong><br>
              ${data.current.temp_c}°C<br>
              ${data.current.condition.text}
            `);
        }
      },
      error: (err) => {
        console.error('Hava durumu hatası:', err);
        this.weather = null;
        this.error = 'Hava durumu bilgisi alınamadı. Lütfen şehir adını kontrol edin.';
      },
    });
  }
}