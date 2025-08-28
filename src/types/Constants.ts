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
  SORT: 'SORT',
  SAVE_AND_UNSORT: 'SAVE_AND_UNSORT',
} as const;

type Action = (typeof Action)[keyof typeof Action];

const SortMode = {
  NONE: 'NONE',
  DATE: 'DATE',
  NAME: 'NAME',
} as const;

type SortMode = (typeof SortMode)[keyof typeof SortMode];

const SortDir = {
  ASC: 'ASC',
  DESC: 'DESC',
} as const;

type SortDir = (typeof SortDir)[keyof typeof SortDir];

export { Action, Mode, SortMode, SortDir };
