import { Hero } from './hero.interface';
import { PowerStat } from './hero.interface';

export interface HeroPowerstatsChange {
  hero: Hero;
  powerstat: PowerStat;
  value: number;
}