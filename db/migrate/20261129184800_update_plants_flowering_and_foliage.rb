# frozen_string_literal: true

class UpdatePlantsFloweringAndFoliage < ActiveRecord::Migration[7.2]
  def up
    remove_reference :plants, :flower_characteristics, foreign_key: true, type: :uuid
    drop_table :flower_characteristics

    change_table :plants, bulk: true do |t|
      t.boolean :flowering, default: false, null: false
      t.string :flower_season
      t.string :flower_color
      t.string :foliage_color
    end
  end

  def down
    change_table :plants, bulk: true do |t|
      t.remove :flowering, :flower_season, :flower_color, :foliage_color
    end

    create_table :flower_characteristics, id: :uuid do |t|
      t.string :season
      t.string :color
      t.timestamps
    end

    add_reference :plants, :flower_characteristics, foreign_key: true, type: :uuid
  end
end
