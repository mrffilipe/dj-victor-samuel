using VictorSamuel.Application.Services.User.Dto;

namespace VictorSamuel.Application.Services.User
{
    public class UserService : IUserService
    {
        public Task AddAsync(RegisterUserDto dto)
        {
            throw new NotImplementedException();
        }

        public Task UpdateAsync(UpdateUserDto dto)
        {
            throw new NotImplementedException();
        }

        public Task DeleteAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task<Domain.Entities.User> GetByIdAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task<IEnumerable<Domain.Entities.User>> GetAllAsync()
        {
            throw new NotImplementedException();
        }

        public Task<bool> AlreadyExists()
        {
            throw new NotImplementedException();
        }
    }
}
