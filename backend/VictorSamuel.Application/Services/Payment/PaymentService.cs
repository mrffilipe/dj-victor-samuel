using VictorSamuel.Application.Services.Payment.Dtos;
using VictorSamuel.Domain.Interfaces;

namespace VictorSamuel.Application.Services.Payment
{
    public class PaymentService : IPaymentService
    {
        private readonly IRepository<Domain.Entities.Payment> _repository;

        public PaymentService(IRepository<Domain.Entities.Payment> repository)
        {
            _repository = repository;
        }

        public Task AddAsync(RegisterPaymentDto dto)
        {
            throw new NotImplementedException();
        }

        public Task UpdateAsync(UpdatePaymentDto dto)
        {
            throw new NotImplementedException();
        }

        public Task<Domain.Entities.Payment> GetByIdAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task<IEnumerable<Domain.Entities.Payment>> GetAllAsync()
        {
            throw new NotImplementedException();
        }
    }
}
