# frozen_string_literal: true

source 'https://rubygems.org'
git_source(:github) { |repo| "https://github.com/#{repo}.git" }

ruby '3.3.5'

gem 'rails', '~> 7.2'
gem 'pg', '~> 1.5'
gem 'puma', '~> 6.4'
gem 'sprockets-rails'
gem 'vite_rails', '~> 3.0'
gem 'active_model_serializers', '~> 0.10'
gem 'jbuilder', '~> 2.11'
gem 'bootsnap', '>= 1.4.4', require: false
gem 'rubocop', require: false

group :development, :test do
  gem 'debug', platforms: %i[mri windows]
  gem 'factory_bot_rails'
  gem 'faker'
  gem 'rspec-rails', '~> 7.0'
end

group :development do
  gem 'web-console', '>= 4.1.0'
  gem 'listen', '~> 3.9'
  gem 'rack-mini-profiler', '~> 3.3'
  gem 'spring'
end

group :test do
  gem 'capybara', '>= 3.39'
  gem 'selenium-webdriver', '>= 4.11'
  gem 'cucumber-rails', require: false
  gem 'database_cleaner-active_record'
  gem 'site_prism'
  gem 'capybara-screenshot'
end

gem 'tzinfo-data', platforms: %i[mingw mswin x64_mingw jruby]
