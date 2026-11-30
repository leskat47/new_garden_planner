import routes from './routes';
import apiRequest from './api_request';
import type { PlantFormValues } from '../types/models';

export const addPlant = (
  values: PlantFormValues,
  successAction: (response: unknown) => void
): void => {
  apiRequest({
    method: 'post',
    url: routes.ADD_PLANT(),
    successAction,
    body: JSON.stringify(values),
  });
};

export const updatePlant = (
  id: string | number,
  values: PlantFormValues,
  successAction: (response: unknown) => void
): void => {
  apiRequest({
    method: 'PATCH',
    url: routes.UPDATE_PLANT(id),
    successAction,
    body: JSON.stringify(values),
  });
};

export const deletePlant = (
  id: string | number,
  successAction: (response: unknown) => void
): void => {
  apiRequest({
    method: 'delete',
    url: routes.DELETE_PLANT(id),
    successAction,
  });
};
