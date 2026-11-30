const apiBase = 'api/v1';

const routes = {
  ADD_PLANT: (): string => `${apiBase}/plants`,
  UPDATE_PLANT: (id: string | number): string => `${apiBase}/plants/${id}`,
  ADD_PLANTING: (locationId: string | number): string =>
    `${apiBase}/locations/${locationId}/plantings`,
  UPDATE_PLANTING: (
    locationId: string | number,
    id: string | number
  ): string => `${apiBase}/locations/${locationId}/plantings/${id}`,
  DELETE_PLANT: (id: string | number): string => `${apiBase}/plants/${id}`,
  DELETE_PLANTING: (locationId: string | number, id: string | number): string =>
    `${apiBase}/locations/${locationId}/plantings/${id}`,
};

export default routes;
