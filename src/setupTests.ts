import { TextDecoder, TextEncoder } from 'util';

declare global {
  // eslint-disable-next-line no-var
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}

// React Router 7 expects these in the Jest environment.
Object.assign(globalThis, { TextDecoder, TextEncoder });

// Configure React 19 act() for CRA/Jest.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
