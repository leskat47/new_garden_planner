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

    const nameInput = screen.getByLabelText('Name');
    const exposureInput = screen.getByLabelText('Exposure');
    const moistureInput = screen.getByLabelText('Moisture');
    const foliageColorInput = screen.getByLabelText('Foliage Color');
    const floweringCheckbox = screen.getByLabelText('Flowering');
    const descriptionInput = screen.getByLabelText('Description');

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

    expect(screen.queryByLabelText('Flower Season')).toBeNull();
    expect(screen.queryByLabelText('Flower Color')).toBeNull();

    fireEvent.click(floweringCheckbox);
    expect(floweringCheckbox.checked).toBe(true);

    const flowerSeasonInput = screen.getByLabelText('Flower Season');
    const flowerColorInput = screen.getByLabelText('Flower Color');
    fireEvent.change(flowerSeasonInput, { target: { value: 'Spring' } });
    expect(flowerSeasonInput.value).toBe('Spring');
    fireEvent.change(flowerColorInput, { target: { value: 'Pink' } });
    expect(flowerColorInput.value).toBe('Pink');
  });
});
