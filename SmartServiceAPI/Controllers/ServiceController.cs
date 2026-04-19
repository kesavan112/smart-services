using Microsoft.AspNetCore.Mvc;
using SmartServiceAPI.Data;
using SmartServiceAPI.Models;

namespace SmartServiceAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ServiceController : ControllerBase
    {
        private readonly SmartServiceDbContext _context;

        public ServiceController(SmartServiceDbContext context)
        {
            _context = context;
        }

        // Get All Services
        [HttpGet]
        public IActionResult GetServices()
        {
            var services = _context.Services.ToList();
            return Ok(services);
        }

        // Add Service
        [HttpPost]
        public IActionResult AddService(Service service)
        {
            _context.Services.Add(service);
            _context.SaveChanges();
            return Ok(service);
        }
        [HttpDelete("{id}")]
        public IActionResult DeleteService(int id)
        {
            var service = _context.Services.Find(id);

            if (service == null)
                return NotFound();

            _context.Services.Remove(service);
            _context.SaveChanges();

            return Ok();
        }
        [HttpPut("{id}")]
        public IActionResult UpdateService(int id, Service service)
        {
            var existing = _context.Services.Find(id);

            if (existing == null)
                return NotFound();

            existing.Name = service.Name;
            existing.Description = service.Description;
            existing.Price = service.Price;
            existing.ImageUrl = service.ImageUrl;

            _context.SaveChanges();

            return Ok(existing);
        }
    }
}