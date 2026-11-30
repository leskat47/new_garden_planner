require 'rails_helper'

RSpec.describe "Plants", type: :request do
  describe 'DELETE plant' do
    let!(:area) { FactoryBot.create(:area) }
    let!(:location) { FactoryBot.create(:location, area: area) }
    let!(:plant) { FactoryBot.create(:plant) }
    let!(:unused_plant) { FactoryBot.create(:plant) }
    let!(:planting) { FactoryBot.create(:planting, location: location, plant: plant) }

    it 'deletes an unused plant' do
      delete api_v1_plant_path(unused_plant.id)
      body = JSON.parse(response.body)

      aggregate_failures do
        expect(response).to have_http_status(:ok)
        expect(body['notice']).to eq('Plant was successfully removed.')
        expect(Plant.count).to eq(1)
      end
    end

    it 'does not delete a used plant' do
      delete api_v1_plant_path(plant.id)
      body = JSON.parse(response.body)
      
      aggregate_failures do
        expect(response).to have_http_status(:ok)
        expect(body['error']).to eq('This plant is in use and cannot be deleted.')
        expect(Plant.count).to eq(2)
      end
    end
  end

  describe 'POST plant' do
    it 'adds a non-flowering plant with foliage color' do
      post api_v1_plants_path, params: {
        name: 'Fern',
        exposure: 'shade',
        moisture: 'wet',
        foliage_color: 'deep green',
        flowering: false,
        description: 'text'
      }
      body = JSON.parse(response.body)
      aggregate_failures do
        expect(response).to have_http_status(:ok)
        expect(body['name']).to eq('Fern')
        expect(body['foliage_color']).to eq('deep green')
        expect(body['flowering']).to eq(false)
        expect(body['flower_season']).to be_nil
        expect(body['flower_color']).to be_nil
      end
    end

    it 'adds a flowering plant with season, color, and foliage color' do
      post api_v1_plants_path, params: {
        name: 'Azalea',
        exposure: 'sun',
        moisture: 'moist',
        foliage_color: 'green',
        flowering: true,
        flower_season: 'spring',
        flower_color: 'pink',
        description: 'shrub'
      }
      body = JSON.parse(response.body)
      aggregate_failures do
        expect(response).to have_http_status(:ok)
        expect(body['name']).to eq('Azalea')
        expect(body['foliage_color']).to eq('green')
        expect(body['flowering']).to eq(true)
        expect(body['flower_season']).to eq('spring')
        expect(body['flower_color']).to eq('pink')
      end
    end
  end

  describe 'PATCH plant' do
    let!(:plant) { FactoryBot.create(:plant) }

    it 'updates a plant' do
      patch api_v1_plant_path(plant.id), params: {
        name: 'Updated Rose',
        exposure: 'full sun',
        moisture: 'moderate',
        foliage_color: 'dark green',
        flowering: true,
        flower_season: 'summer',
        flower_color: 'red',
        description: 'updated description'
      }
      body = JSON.parse(response.body)
      aggregate_failures do
        expect(response).to have_http_status(:ok)
        expect(body['name']).to eq('Updated Rose')
        expect(body['foliage_color']).to eq('dark green')
        expect(body['flowering']).to eq(true)
        expect(body['flower_season']).to eq('summer')
        expect(body['flower_color']).to eq('red')
      end
    end
  end  
end
