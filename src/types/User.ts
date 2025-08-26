export type User = {
  uuid: string;
  name: string;
  image?: string;
};

export const defaultUser: User = {
  uuid: crypto.randomUUID(),
  name: 'Kalle',
};
