export interface Plant {
  id: string | number;
  key?: string | number;
  name: string;
  exposure: string;
  moisture: string;
  foliage_color?: string | null;
  flowering?: boolean;
  flower_season?: string | null;
  flower_color?: string | null;
  description: string;
}

export interface PlantFormValues {
  name: string;
  exposure: string;
  moisture: string;
  foliage_color: string;
  flowering: boolean;
  flower_season: string | null;
  flower_color: string | null;
  description: string;
}

export interface Planting {
  id: string | number;
  date_planted: string;
  description: string;
  plant: Plant;
  location_id?: string | number;
}

export interface PlantingFormValues {
  date_planted: string;
  plant_id: string | number;
  description: string;
}

export interface Location {
  id: string | number;
  name: string;
  description?: string;
  plantings: Array<string | number>;
}

export interface Area {
  id: string | number;
  name: string;
  description?: string;
  locations: Array<string | number>;
}

export interface GardenState {
  areas?: Record<string, Area>;
  locations?: Record<string, Location>;
  plantings?: Record<string, Planting>;
}

export interface PlantsState {
  plantList?: Plant[];
}

export interface LoadingState {
  loading: boolean;
}

export interface RootState {
  garden: GardenState;
  plants: PlantsState;
  loadingStatus: LoadingState;
}
