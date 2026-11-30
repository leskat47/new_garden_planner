# frozen_string_literal: true

class Plant < ApplicationRecord
  has_many :plantings

  validates :flower_season, :flower_color, presence: true, if: :flowering?

  before_save :clear_flower_details_unless_flowering

  private

  def clear_flower_details_unless_flowering
    return if flowering?

    self.flower_season = nil
    self.flower_color = nil
  end
end
