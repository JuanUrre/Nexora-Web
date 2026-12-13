import * as migration_20261213_223053_nexora_ecosystem from './20261213_223053_nexora_ecosystem';
import * as migration_20261213_223820_seed_storefront from './20261213_223820_seed_storefront';
import * as migration_20261213_224100_normalize_iphone_label from './20261213_224100_normalize_iphone_label';

export const migrations = [
  {
    up: migration_20261213_223053_nexora_ecosystem.up,
    down: migration_20261213_223053_nexora_ecosystem.down,
    name: '20261213_223053_nexora_ecosystem'
  },
  {
    up: migration_20261213_223820_seed_storefront.up,
    down: migration_20261213_223820_seed_storefront.down,
    name: '20261213_223820_seed_storefront'
  },
  {
    up: migration_20261213_224100_normalize_iphone_label.up,
    down: migration_20261213_224100_normalize_iphone_label.down,
    name: '20261213_224100_normalize_iphone_label'
  },
];
