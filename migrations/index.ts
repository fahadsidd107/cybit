import * as migration_20261215_020315_initial from './20261215_020315_initial';
import * as migration_20261216_003633_technology_display from './20261216_003633_technology_display';

export const migrations = [
  {
    up: migration_20261215_020315_initial.up,
    down: migration_20261215_020315_initial.down,
    name: '20261215_020315_initial',
  },
  {
    up: migration_20261216_003633_technology_display.up,
    down: migration_20261216_003633_technology_display.down,
    name: '20261216_003633_technology_display'
  },
];
