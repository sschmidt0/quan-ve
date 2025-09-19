import { env } from 'core/environment';
import { UserDTO } from 'infra/dto';
import { http } from '../../http';
import { Repository } from './user.model';

const END_POINT = `${env.ffpApiURL}/users`;

export const UserRepository: Repository = {
  getAuthenticated: (signal) => {
    const url = `${END_POINT}/authenticated`;
    return http.get<UserDTO>(url, { signal });
  },
};
