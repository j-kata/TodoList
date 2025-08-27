const Direction = {
  UP: 'UP',
  DOWN: 'DOWN',
} as const;

type Direction = (typeof Direction)[keyof typeof Direction];

const Mode = {
  ADD: 'ADD',
  EDIT: 'EDIT',
} as const;

type Mode = (typeof Mode)[keyof typeof Mode];

export { Direction, Mode };
