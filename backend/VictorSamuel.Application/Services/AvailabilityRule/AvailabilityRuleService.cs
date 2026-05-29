using VictorSamuel.Application.Services.AvailabilityRule.Dtos;
using VictorSamuel.Domain.Interfaces;

namespace VictorSamuel.Application.Services.AvailabilityRule
{
    public class AvailabilityRuleService : IAvailabilityRuleService
    {
        private readonly IRepository<Domain.Entities.AvailabilityRule> _repository;

        public AvailabilityRuleService(IRepository<Domain.Entities.AvailabilityRule> repository)
        {
            _repository = repository;
        }

        public Task AddAsync(RegisterAvailabilityRuleDto dto)
        {
            throw new NotImplementedException();
        }

        public Task UpdateAsync(UpdateAvailabilityRuleDto dto)
        {
            throw new NotImplementedException();
        }

        public Task DeleteAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task<Domain.Entities.AvailabilityRule> GetByIdAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task<IEnumerable<Domain.Entities.AvailabilityRule>> GetAllAsync()
        {
            throw new NotImplementedException();
        }
    }
}
