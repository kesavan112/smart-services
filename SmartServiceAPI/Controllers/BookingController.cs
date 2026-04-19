using Microsoft.AspNetCore.Mvc;
using SmartServiceAPI.Data;
using SmartServiceAPI.Models;

namespace SmartServiceAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookingController : ControllerBase
    {
        private readonly SmartServiceDbContext _context;

        public BookingController(SmartServiceDbContext context)
        {
            _context = context;
        }

        // GET: api/Booking
        [HttpGet]
        public IActionResult GetBookings()
        {
            var bookings = _context.Bookings.ToList();
            return Ok(bookings);
        }

        // POST: api/Booking
        [HttpPost]
        public IActionResult CreateBooking([FromBody] Booking booking)
        {
            if (booking == null)
                return BadRequest("Invalid booking data");

            booking.Status = "Pending";

            _context.Bookings.Add(booking);
            _context.SaveChanges();

            return Ok(booking);
        }
        [HttpPut("assign/{id}")]
        public IActionResult AssignProvider(int id, [FromBody] string providerName)
        {
            var booking = _context.Bookings.Find(id);

            if (booking == null)
                return NotFound("Booking not found");

            booking.ProviderName = providerName;
            booking.ProviderStatus = "Assigned";

            _context.SaveChanges();

            return Ok(booking);
        }
        [HttpPut("accept/{id}")]
        public IActionResult AcceptBooking(int id)
        {
            var booking = _context.Bookings.Find(id);

            if (booking == null)
                return NotFound();

            booking.ProviderStatus = "Accepted";

            _context.SaveChanges();

            return Ok(booking);
        }
        [HttpPut("progress/{id}")]
        public IActionResult UpdateProgress(int id, [FromBody] string status)
        {
            var booking = _context.Bookings.Find(id);

            if (booking == null)
                return NotFound();

            booking.ProviderStatus = status;
            // InProgress / Completed

            _context.SaveChanges();

            return Ok(booking);
        }

        // UPDATE STATUS (FIXED)
        // PUT: api/Booking/5/status?status=Approved
        [HttpPut("{id}/status")]
        public IActionResult UpdateStatus(int id, [FromQuery] string status)
        {
            var booking = _context.Bookings.Find(id);

            if (booking == null)
                return NotFound("Booking not found");

            booking.Status = status;

            _context.SaveChanges();

            return Ok(booking);
        }

        // DELETE: api/Booking/5
        [HttpDelete("{id}")]
        public IActionResult DeleteBooking(int id)
        {
            var booking = _context.Bookings.Find(id);

            if (booking == null)
                return NotFound("Booking not found");

            _context.Bookings.Remove(booking);
            _context.SaveChanges();

            return Ok("Booking deleted successfully");
        }
    }
}