import * as migration_20261215_020315_initial from './20261215_020315_initial';
import * as migration_20261216_003633_technology_display from './20261216_003633_technology_display';
import * as migration_20261223_002241_site_settings from './20261223_002241_site_settings';

export const migrations = [
  {
    up: migration_20261215_020315_initial.up,
    down: migration_20261215_020315_initial.down,
    name: '20261215_020315_initial',
  },
  {
    up: migration_20261216_003633_technology_display.up,
    down: migration_20261216_003633_technology_display.down,
    name: '20261216_003633_technology_display',
  },
  {
    up: migration_20261223_002241_site_settings.up,
    down: migration_20261223_002241_site_settings.down,
    name: '20261223_002241_site_settings'
  },
];
