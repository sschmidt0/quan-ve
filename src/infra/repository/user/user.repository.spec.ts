import { http } from 'infra/http';
import { UserRepository } from './user.repository';

const mockedSignal: AbortSignal = undefined;
describe('User repository', () => {
  let mockGet: unknown;

  beforeEach(() => {
    mockGet = jest.spyOn(http, 'get').mockResolvedValue(undefined);
  });

  it('should call the authenticated user endpoint', async () => {
    await UserRepository.getAuthenticated(mockedSignal);

    expect(mockGet).toHaveBeenCalledWith('ffpApiURL/users/authenticated', { signal: undefined });
  });
});
