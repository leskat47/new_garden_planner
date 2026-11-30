import routes from './routes';
import apiRequest from './api_request';
import type { PlantingFormValues } from '../types/models';

export const addPlantingRequest = (locationId: string | number) => {
  return (
    values: PlantingFormValues,
    successAction: (response: unknown) => void
  ): void => {
    apiRequest({
      method: 'post',
      url: routes.ADD_PLANTING(locationId),
      successAction,
      body: JSON.stringify(values),
    });
  };
};

interface UpdatePlantingParams {
  locationId: string | number;
  id: string | number;
  values: PlantingFormValues;
  successAction: (response: unknown) => void;
}

export const updatePlanting = ({
  locationId,
  id,
  values,
  successAction,
}: UpdatePlantingParams): void => {
  apiRequest({
    method: 'PATCH',
    url: routes.UPDATE_PLANTING(locationId, id),
    successAction,
    body: JSON.stringify(values),
  });
};

interface DeletePlantingParams {
  locationId: string | number;
  id: string | number;
  updatePlantings: (response: { id: string | number }) => void;
}

export const deletePlanting = ({
  locationId,
  id,
  updatePlantings,
}: DeletePlantingParams): void => {
  apiRequest<{ id: string | number; error?: string; notice?: string }>({
    method: 'delete',
    url: routes.DELETE_PLANTING(locationId, id),
    successAction: updatePlantings,
  });
};
