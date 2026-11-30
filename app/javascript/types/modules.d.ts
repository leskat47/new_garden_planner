declare module '@rails/actioncable' {
  export function createConsumer(url?: string): unknown;
}

declare module '@rails/ujs' {
  const Rails: { start: () => void };
  export default Rails;
}

declare module '@rails/activestorage' {
  export function start(): void;
}

declare module 'redux-mock-store' {
  import type { Store } from 'redux';
  export default function configureMockStore<S = unknown>(): (
    initialState?: S
  ) => Store<S>;
}
