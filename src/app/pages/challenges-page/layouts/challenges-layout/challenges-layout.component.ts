import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UiTitleComponent } from '@shared/ui/ui-title/ui-title.component';

@Component({
  selector: 'app-challenges-layout',
  imports: [
    RouterOutlet,
    UiTitleComponent],
  templateUrl: './challenges-layout.component.html',
  styleUrl: './challenges-layout.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChallengesLayoutComponent { }
