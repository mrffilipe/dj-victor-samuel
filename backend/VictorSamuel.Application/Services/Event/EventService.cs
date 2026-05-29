using VictorSamuel.Application.Services.Event.Dto;
using VictorSamuel.Domain.Interfaces;

namespace VictorSamuel.Application.Services.Event
{
    public class EventService : IEventService
    {
        private readonly IRepository<Domain.Entities.Event> _repository;

        public EventService(IRepository<Domain.Entities.Event> repository)
        {
            _repository = repository;
        }

        public Task AddAsync(RegisterEventDto dto)
        {
            throw new NotImplementedException();
        }

        public Task DeleteAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task UpdateAsync(UpdateEventDto dto)
        {
            throw new NotImplementedException();
        }

        public Task<Domain.Entities.Event> GetByIdAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task<IEnumerable<Domain.Entities.Event>> GetAllByDateAsync(DateOnly date)
        {
            throw new NotImplementedException();
        }

        public Task<IEnumerable<Domain.Entities.Event>> GetUpcomingAsync()
        {
            throw new NotImplementedException();
        }

        public Task<bool> IsAvailableAsync()
        {
            throw new NotImplementedException();
        }
    }
}
