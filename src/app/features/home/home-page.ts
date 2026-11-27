import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../../config/profile';
import { site } from '../../../config/site.config';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  protected readonly site = site;
  protected readonly interests = profile.interests.map((label, index) => ({
    label,
    index: String(index + 1).padStart(2, '0'),
  }));
}
