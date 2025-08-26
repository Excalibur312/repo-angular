import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
    selector: 'app-root',
    imports: [FormsModule],
    template: `
 <!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kredi Hesaplayıcı</title>
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
        /* Inter font için özel stiller */
        body {
            font-family: 'Inter', sans-serif;
        }
    </style>
</head>
<body class="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-800 flex items-center justify-center p-4">

    <div class="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 hover:scale-105">
        <h1 class="text-3xl font-extrabold text-gray-900 mb-6 text-center">Kredi Hesaplayıcı</h1>

        <!-- Kredi Miktarı Girişi -->
        <div class="mb-4">
            <label for="loanAmount" class="block text-gray-700 text-sm font-semibold mb-2">
                Kredi Miktarı ($)
            </label>
            <input
               [(ngModel)] = "kredimiktari"
                type="number"
                id="loanAmount"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200  "
                placeholder="Örn: 200000"
                min="0"
            />
        </div>

        <!-- Yıllık Faiz Oranı Girişi -->
        <div class="mb-4">
            <label for="interestRate" class="block text-gray-700 text-sm font-semibold mb-2">
                Faiz Oranı (%)
            </label>
            <input
                [(ngModel)]= "faizorani"
                type="number"
                id="interestRate"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 ease-in-out"
                placeholder="Örn: 4.5"
                readonly
                min="0"
                step="0.01"
            />
        </div>

        <!-- Kredi Vadesi Girişi -->
        <div class="mb-5">
            <label for="loanTerm" class="block text-gray-700 text-sm font-semibold mb-2">
                Kredi Vadesi  
            </label>
            
             <select  [(ngModel)]= "kredivadesayisi" 
             (change)="donusum()">
            @for (taksit of kredivadesi; track taksit) {
              <option  [value]= "taksit" > {{taksit}} Ay</option>
            }  
             </select>
          
        </div>

        <!-- Hesapla Butonu -->
        <button (click)="calculator()" class="w-full bg-purple-700 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-purple-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-75 transition duration-300 ease-in-out shadow-md hover:shadow-lg">
            Hesapla
        </button>

        <!-- Sonuçları Görüntüleme Alanı -->
        <div class="mt-6 p-5 bg-purple-50 rounded-lg shadow-inner">
            <h2 class="text-xl font-bold text-gray-800 mb-3">Hesaplama Sonuçları:</h2>
            <div class="flex justify-between items-center py-2 border-b border-purple-200">
                <span class="text-gray-700 font-medium">Tahmini Aylık Ödeme: {{ayliksonuc}}</span>
            
            </div>
            <div class="flex justify-between items-center pt-2">
                <span  class="text-gray-700 font-medium">Toplam Ödeme:{{toplamsonuc}}</span>
                <div>
                <span class="text-gray-700 font-medium">Yıllık Faiz: {{yillikfaiz}}        </span> 
               </div>
               <div class="text-gray-700 font-medium"> 
                <span > @for(data of aylikodemeler; track data) {
                  <div>{{data}}  Kalan ödeme</div> 
                }</span>
                
               </div>
            </div>
        </div>
    </div>

  
  `
})
export class App {
    kredimiktari: number = 0;
    faizorani: number = 0;
    kredivadesi: number[] = [3, 6, 9, 12, 24, 36, 48, 60];
    kredivadesayisi: number = 3; // Make sure this matches exactly with what you're using
    ayliksonuc: number = 0;
    toplamsonuc: number = 0;
    yillikfaiz: number = 0;


    kalanmiktar: number= 0;
    aylikodemeler: number[] = []
    private readonly faizOranlari: Record<number, number> = {
        3: 3.5,
        6: 3.3,
        9: 3.1,
        12: 2.9,
        24: 2.8,
        36: 2.6,
        48: 2.3,
        60: 2.1
    };

    donusum() {
        console.log('donusum() çağrıldı. kredivadesayisi:', this.kredivadesayisi);

         
        this.faizorani = this.faizOranlari[this.kredivadesayisi] ?? 1;

        console.log('Yeni faizorani:', this.faizorani);
    }


    calculator() {

        this.yillikfaiz = (this.kredimiktari * this.faizorani) - this.kredimiktari;
        let yil: number;
        if (this.kredivadesayisi <= 12) {
            yil = 1;
        } else {
            yil = Math.floor(this.kredivadesayisi / 12);
        }
      

        this.toplamsonuc = this.kredimiktari + (this.yillikfaiz * yil);
        
        this.ayliksonuc = this.toplamsonuc / this.kredivadesayisi;
        console.log('toplam sonuç çağırıldı', this.toplamsonuc);
           
       for (let i = 0; i < this.kredivadesayisi; i++) {
    const kalan = this.toplamsonuc - this.ayliksonuc * (i + 1);
    this.aylikodemeler.push(Number(kalan.toFixed(2)));
}
    }

     
}
