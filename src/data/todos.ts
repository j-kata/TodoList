import type { Todo } from '../types/Todo';

export const todos: Todo[] = [
  {
    uuid: '1a2b3c4d-1234-5678-90ab-abcdef123456',
    title: 'Köp mjölk',
    userName: 'Katja',
    completed: false,
    date: '2025-08-20T10:15:30.000Z',
  },
  {
    uuid: '2b3c4d5e-2345-6789-01bc-bcdef2345678',
    title: 'Gå ut med hunden',
    userName: 'Erik',
    completed: true,
    date: '2025-08-19T08:45:00.000Z',
  },
  {
    uuid: '3c4d5e6f-3456-7890-12cd-cdef34567890',
    title: 'Betala elräkningen',
    userName: 'Anna',
    completed: false,
    date: '2025-08-18T17:25:45.000Z',
  },
  {
    uuid: '4d5e6f70-4567-8901-23de-def456789012',
    title: 'Boka tandläkartid',
    userName: 'Jonas',
    completed: false,
    date: '2025-08-20T13:10:20.000Z',
  },
  {
    uuid: '5e6f7081-5678-9012-34ef-ef5678901234',
    title: 'Lämna tillbaka böcker',
    userName: 'Sara',
    completed: true,
    date: '2025-08-17T14:55:10.000Z',
  },
  {
    uuid: '6f708192-6789-0123-45f0-f06789012345',
    title: 'Planera veckans meny',
    userName: 'Katja',
    completed: false,
    date: '2025-08-20T09:05:35.000Z',
  },
  {
    uuid: '708192a3-7890-1234-56f1-0f7890123456',
    title: 'Skicka in projektuppgift',
    userName: 'Erik',
    completed: false,
    date: '2025-08-21T11:20:50.000Z',
  },
  {
    uuid: '8192a304-8901-2345-67f2-1f8901234567',
    title: 'Handla grönsaker',
    userName: 'Anna',
    completed: true,
    date: '2025-08-19T18:40:00.000Z',
  },
  {
    uuid: '92a304b5-9012-3456-78f3-2f9012345678',
    title: 'Skriva CV',
    userName: 'Jonas',
    completed: false,
    date: '2025-08-20T15:00:00.000Z',
  },
  {
    uuid: 'a304b516-0123-4567-89f4-3fa012345678',
    title: 'Tvätta bilen',
    userName: 'Sara',
    completed: false,
    date: '2025-08-18T12:30:15.000Z',
  },
];
