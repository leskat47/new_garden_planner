import { normalize, schema } from 'normalizr';
import type { Area, Location, Planting } from '../../types/models';

const planting = new schema.Entity('planting');

const location = new schema.Entity('locations', {
  plantings: [planting],
});

const area = new schema.Entity('areas', {
  locations: [location],
});

export interface NormalizedEntities {
  areas?: Record<string, Area>;
  locations?: Record<string, Location>;
  planting?: Record<string, Planting>;
  plantings?: Record<string, Planting>;
}

const normalizeData = (sourceData: { areas: unknown[] }) =>
  normalize<unknown, NormalizedEntities>(sourceData, { areas: [area] });

export default normalizeData;
