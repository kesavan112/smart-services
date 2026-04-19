using Microsoft.AspNetCore.Mvc;
using SmartServiceAPI.Data;
using SmartServiceAPI.Models;

namespace SmartServiceAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FeedbackController : ControllerBase
    {
        private readonly SmartServiceDbContext _context;

        public FeedbackController(SmartServiceDbContext context)
        {
            _context = context;
        }


        // POST : Submit Feedback

        [HttpPost]
        public async Task<IActionResult> AddFeedback(Feedback feedback)
        {
            if (feedback == null)
                return BadRequest();

            _context.Feedbacks.Add(feedback);

            await _context.SaveChangesAsync();

            return Ok(feedback);
        }



        // GET : Get All Feedback

        [HttpGet]
        public IActionResult GetAll()
        {
            var data = _context.Feedbacks
                .OrderByDescending(x => x.CreatedDate)
                .ToList();

            return Ok(data);
        }
        // DELETE: api/Feedback/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteFeedback(int id)
        {
            var feedback = await _context.Feedbacks.FindAsync(id);

            if (feedback == null)
                return NotFound();

            _context.Feedbacks.Remove(feedback);
            await _context.SaveChangesAsync();

            return Ok();
        }
    }
}