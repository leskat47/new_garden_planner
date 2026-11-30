# frozen_string_literal: true

Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      resources :areas, only: [:index]
      resources :plants, only: %i[index create update destroy]

      resources :locations do
        resources :plantings, only: %i[show create update destroy]
      end
    end
  end

  root 'plants#index'
  get '*path', to: 'plants#index'
end
