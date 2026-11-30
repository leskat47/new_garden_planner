import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PlantModal from './PlantModal';

describe('Plant modal tests', () => {
  it('shows a form in the modal and toggles flower fields when flowering is checked', () => {
    render(
      <PlantModal
        handleFinish={() => {}}
        handleCancel={() => {}}
        visible={true}
      />
    );

    const nameInput = screen.getByLabelText<HTMLInputElement>(/^Name/i);
    const exposureInput = screen.getByLabelText<HTMLInputElement>(/^Exposure/i);
    const moistureInput = screen.getByLabelText<HTMLInputElement>(/^Moisture/i);
    const foliageColorInput =
      screen.getByLabelText<HTMLInputElement>(/^Foliage Color/i);
    const floweringCheckbox =
      screen.getByLabelText<HTMLInputElement>(/^Flowering/i);
    const descriptionInput =
      screen.getByLabelText<HTMLInputElement>(/^Description/i);

    fireEvent.change(nameInput, { target: { value: 'A' } });
    expect(nameInput.value).toBe('A');
    fireEvent.change(exposureInput, { target: { value: 'B' } });
    expect(exposureInput.value).toBe('B');
    fireEvent.change(moistureInput, { target: { value: 'C' } });
    expect(moistureInput.value).toBe('C');
    fireEvent.change(foliageColorInput, { target: { value: 'Green' } });
    expect(foliageColorInput.value).toBe('Green');
    fireEvent.change(descriptionInput, { target: { value: 'D' } });
    expect(descriptionInput.value).toBe('D');

    expect(screen.queryByLabelText(/^Flower Season/i)).toBeNull();
    expect(screen.queryByLabelText(/^Flower Color/i)).toBeNull();

    fireEvent.click(floweringCheckbox);
    expect(floweringCheckbox.checked).toBe(true);

    const flowerSeasonSelect = screen.getByLabelText(/^Flower Season/i);
    fireEvent.mouseDown(flowerSeasonSelect);
    fireEvent.click(screen.getByText('spring'));
    fireEvent.click(screen.getByText('summer'));
    expect(flowerSeasonSelect.textContent).toContain('spring, summer');

    const flowerColorInput =
      screen.getByLabelText<HTMLInputElement>(/^Flower Color/i);
    fireEvent.mouseDown(flowerColorInput);
    expect(screen.getByText('blue')).toBeTruthy();
    expect(screen.getByText('yellow')).toBeTruthy();

    fireEvent.change(flowerColorInput, { target: { value: 'coral' } });
    fireEvent.click(screen.getByText('Add "coral"'));
    expect(flowerColorInput.value).toBe('coral');
  });
});
