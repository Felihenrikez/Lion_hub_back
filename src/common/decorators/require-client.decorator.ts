import { SetMetadata } from '@nestjs/common';

export const REQUIRED_CLIENT_KEY = 'requiredClient';

/** Restricts the route to users with this client role (or admin). */
export const RequireClient = (clientId: string) =>
  SetMetadata(REQUIRED_CLIENT_KEY, clientId);
