using System;

namespace SmartServiceAPI.Models
{
    public class Feedback
    {
        public int Id { get; set; }

        public string Name { get; set; }

        public string Message { get; set; }

        public int Rating { get; set; }

        public string UserEmail { get; set; }

        public DateTime CreatedDate { get; set; } = DateTime.Now;
    }
}