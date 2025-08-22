import { Component } from '@angular/core';
import { environment } from '@environments/environment';
import { AppLayoutComponent } from '@features/layouts/app-layout/app-layout.component';


@Component({
  selector: 'app-root',
  imports: [AppLayoutComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = environment.appName;
}
