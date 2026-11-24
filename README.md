### Garden Planner

This is a personal project to keep track of what is planted in different parts of my garden and plan for the coming season. For specifics on the plan for this project see my [planning doc](./docs/plan.md).

# Getting setup

Prerequisites: Ruby 3.3.5, Node.js 20, and PostgreSQL.

Install backend and frontend dependencies:

```sh
bundle install
npm install
```

# Database setup

Set up the database and optionally load sample data:

```sh
bundle exec rails db:create db:migrate
bundle exec rails db:seed
```

# Running the servers

Start the Rails API/app server and the Vite dev server in separate terminals:

```sh
# Terminal 1: Rails server (http://localhost:3000)
bundle exec rails s

# Terminal 2: Vite dev server (HMR & frontend assets)
bin/vite dev
```

To build frontend assets for production:

```sh
npm run build
```

# Testing

For backend tests, run:

```sh
bundle exec rspec
```

For frontend tests (Vitest), run:

```sh
npm test
```
