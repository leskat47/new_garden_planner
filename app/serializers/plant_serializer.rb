# frozen_string_literal: true

class PlantSerializer < ActiveModel::Serializer
  attributes :id, :name, :exposure, :moisture, :description,
             :flowering, :flower_season, :flower_color, :foliage_color
end
