# frozen_string_literal: true

require 'faker'

FactoryBot.define do
  factory :plant, class: 'Plant' do
    name { Faker::Alphanumeric.alpha(number: 6) }
    exposure { Faker::Alphanumeric.alpha(number: 6) }
    moisture { Faker::Alphanumeric.alpha(number: 6) }
    description { Faker::Alphanumeric.alpha(number: 6) }
  end
end
