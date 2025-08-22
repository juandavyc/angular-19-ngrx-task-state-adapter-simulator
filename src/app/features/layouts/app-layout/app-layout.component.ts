import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppToolbarComponent } from '../app-toolbar/app-toolbar.component';
import { AppFooterComponent } from '../app-footer/app-footer.component';

@Component({
  selector: 'app-layout',
  imports: [
    AppToolbarComponent,
    RouterOutlet,
    AppFooterComponent,
  ],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppLayoutComponent {

 }
