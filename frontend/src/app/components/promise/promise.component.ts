import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-promise',
  templateUrl: './promise.component.html'
})
export class PromiseComponent {
  @Input() title = '';
}
