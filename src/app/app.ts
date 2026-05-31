import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './modules/home/pages/home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template:'<router-outlet ></router-outlet >'
})
export class App {
  
}
