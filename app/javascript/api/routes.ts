const apiBase = 'api/v1';

const routes = {
  ADD_PLANT: (): string => `${apiBase}/plants`,
  ADD_PLANTING: (locationId: string | number): string =>
    `${apiBase}/locations/${locationId}/plantings`,
  DELETE_PLANT: (id: string | number): string => `${apiBase}/plants/${id}`,
  DELETE_PLANTING: (locationId: string | number, id: string | number): string =>
    `${apiBase}/locations/${locationId}/plantings/${id}`,
};

export default routes;
