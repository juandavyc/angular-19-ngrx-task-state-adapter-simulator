import { ChangeDetectionStrategy, Component } from '@angular/core';
import { environment } from '@environments/environment';



@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './app-footer.component.html',
  styleUrl: './app-footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppFooterComponent {

  appName = environment.appName;
}
