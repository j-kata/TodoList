const Direction = {
  UP: 'UP',
  DOWN: 'DOWN',
} as const;

type Direction = (typeof Direction)[keyof typeof Direction];

export { Direction };
