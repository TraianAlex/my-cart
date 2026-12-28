export {};

declare global {
  // eslint-disable-next-line no-var
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}

// Configure React 19 act() for CRA/Jest.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
