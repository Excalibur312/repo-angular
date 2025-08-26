import { Component, signal } from '@angular/core';
 
import { About } from './about/about';
import { Home } from './home/home';
import { Contact} from './contact/contact';
import { NotDefteri } from './not-defteri/not-defteri';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [  About, Home, Contact, NotDefteri,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');

  helloworld: string ="Bu bir Test Yazısıdır";

  HelloWorldDegistirici(event: any){
    this.helloworld = event.target.value;
  }
}
