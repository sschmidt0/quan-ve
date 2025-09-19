import { UserDTO } from 'infra/dto';

export interface Repository {
  getAuthenticated(signal: Signal): Promise<UserDTO>;
}
