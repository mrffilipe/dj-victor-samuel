using VictorSamuel.Application.Services.DayBlock.Dto;
using VictorSamuel.Domain.Interfaces;

namespace VictorSamuel.Application.Services.DayBlock
{
    public class DayBlockService : IDayBlockService
    {
        private readonly IRepository<Domain.Entities.DayBlock> _repository;

        public DayBlockService(IRepository<Domain.Entities.DayBlock> repository)
        {
            _repository = repository;
        }

        public Task AddAsync(RegisterDayBlockDto dto)
        {
            throw new NotImplementedException();
        }

        public Task DeleteAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task<Domain.Entities.DayBlock> GetByDateAsync(DateOnly date)
        {
            throw new NotImplementedException();
        }

        public Task<IEnumerable<Domain.Entities.DayBlock>> GetAllAsync()
        {
            throw new NotImplementedException();
        }
    }
}
