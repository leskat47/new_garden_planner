import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureMockStore from 'redux-mock-store';

import PlantTable from './PlantTable';

describe('Plant table tests', () => {
  const storeBuilder = configureMockStore();
  it('renders table and opens PlantingModal when Edit plant is clicked', () => {
    const store = storeBuilder({
      garden: {
        plantings: {
          1: {
            id: 1,
            date_planted: '2024-04-10',
            description: 'North bed',
            plant: { id: 1, name: 'Bruce' },
          },
        },
      },
      plants: {
        plantList: [{ id: 1, name: 'Bruce' }],
      },
    });
    const { container } = render(
      <Provider store={store}>
        <PlantTable plantingIds={[1]} locationId="1" />
      </Provider>
    );
    expect(container.querySelector('table')).toBeTruthy();

    fireEvent.click(screen.getByLabelText('plant actions'));
    fireEvent.click(screen.getByText('Edit'));

    expect(screen.getByText('Edit Planting')).toBeTruthy();
    expect(
      screen.getByLabelText<HTMLInputElement>(/^Planting Date/i).value
    ).toBe('2024-04-10');
    expect(
      screen.getByLabelText<HTMLInputElement>(/^Description/i).value
    ).toBe('North bed');
  });
});
