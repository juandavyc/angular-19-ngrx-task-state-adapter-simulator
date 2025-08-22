import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ui-title',
  imports: [],
  templateUrl: './ui-title.component.html',
  styleUrl: './ui-title.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiTitleComponent {

  title = input.required<string>();
  subtitle = input();
  isHeader = input(false, {transform: booleanAttribute})

}
