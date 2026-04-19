using Microsoft.AspNetCore.Mvc;
using SmartServiceAPI.Data;
using SmartServiceAPI.Models;

namespace SmartServiceAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProviderController : ControllerBase
    {
        private readonly SmartServiceDbContext _context;

        public ProviderController(SmartServiceDbContext context)
        {
            _context = context;
        }

        // Get All Providers
        [HttpGet]
        public IActionResult GetProviders()
        {
            var providers = _context.Providers.ToList();
            return Ok(providers);
        }

        // Add Provider
        [HttpPost]
        public IActionResult AddProvider(Provider provider)
        {
            _context.Providers.Add(provider);
            _context.SaveChanges();
            return Ok(provider);
        }
    }
}