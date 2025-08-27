const Mode = {
  ADD: 'ADD',
  EDIT: 'EDIT',
} as const;

type Mode = (typeof Mode)[keyof typeof Mode];

const Action = {
  ADD: 'ADD',
  EDIT: 'EDIT',
  DELETE: 'DELETE',
  MOVE_UP: 'MOVE_UP',
  MOVE_DOWN: 'MOVE_DOWN',
} as const;

type Action = (typeof Action)[keyof typeof Action];

export { Action, Mode };
