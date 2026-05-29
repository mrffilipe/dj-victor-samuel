using VictorSamuel.Application.Services.TimeBlock.Dto;
using VictorSamuel.Domain.Interfaces;

namespace VictorSamuel.Application.Services.TimeBlock
{
    public class TimeBlockService : ITimeBlockService
    {
        private readonly IRepository<Domain.Entities.TimeBlock> _repository;

        public TimeBlockService(IRepository<Domain.Entities.TimeBlock> repository)
        {
            _repository = repository;
        }

        public Task AddAsync(RegisterTimeBlockDto dto)
        {
            throw new NotImplementedException();
        }

        public Task DeleteAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task<IEnumerable<Domain.Entities.TimeBlock>> GetByDateAsync(DateOnly date)
        {
            throw new NotImplementedException();
        }

        public Task UpdateAsync(UpdateTimeBlockDto dto)
        {
            throw new NotImplementedException();
        }

        public Task<IEnumerable<Domain.Entities.TimeBlock>> GetAllAsync()
        {
            throw new NotImplementedException();
        }
    }
}
