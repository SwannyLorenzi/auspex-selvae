import { Component, ChangeDetectionStrategy, input, signal, computed } from '@angular/core';
import { type Talent, TalentOrigin } from '../../demonlord-models';

export interface OriginGroup {
  origin: TalentOrigin;
  talents: Talent[];
}

@Component({
  selector: 'app-talents',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './talents.html',
  styleUrl: './talents.scss',
})
export class TalentsComponent {
  talents = input.required<Talent[]>();

  protected toggleExpanded = (talentName: string): void => {
    const expanded = this._expanded();
    const next = expanded === talentName ? '' : talentName;
    this._expanded.set(next);
  };

  private _expanded = signal('');
  readonly expanded = this._expanded;

  protected readonly TalentOrigin = TalentOrigin;

  protected readonly groups = computed<OriginGroup[]>(() => {
    const origins: Record<TalentOrigin, Talent[]> = {
      [TalentOrigin.ASCENDANCE]: [],
      [TalentOrigin.APPRENTI]: [],
      [TalentOrigin.EXPERT]: [],
      [TalentOrigin.MAITRE]: [],
    };

    for (const talent of this.talents()) {
      origins[talent.origin].push(talent);
    }

    return Object.entries(origins)
      .filter(([, talents]) => talents.length > 0)
      .map(([origin, talents]) => ({
        origin: origin as TalentOrigin,
        talents: [...talents].sort((a, b) => {
          if (a.level !== b.level) return a.level - b.level;
          return a.name.localeCompare(b.name, 'fr');
        }),
      }));
  });
}
