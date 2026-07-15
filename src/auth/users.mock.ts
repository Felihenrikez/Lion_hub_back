export type ClientRole = 'embonor' | 'embol' | 'polpaico' | 'admin';

export interface MockUser {
  username: string;
  password: string;
  roles: ClientRole[];
}

/** Mock users. Role names match client ids; `admin` sees all. */
export const MOCK_USERS: MockUser[] = [
  {
    username: 'admin',
    password: 'admin',
    roles: ['admin'],
  },
  {
    username: 'embonor',
    password: 'embonor',
    roles: ['embonor'],
  },
  {
    username: 'embol',
    password: 'embol',
    roles: ['embol'],
  },
  {
    username: 'polpaico',
    password: 'polpaico',
    roles: ['polpaico'],
  },
];
