using System;

namespace SmartServiceAPI.Models
{
    public class Booking
    {
        public int Id { get; set; }

        // USER INFO
        public int UserId { get; set; }
        public string UserEmail { get; set; } = string.Empty;

        // SERVICE INFO
        public int ServiceId { get; set; }
        public string ServiceName { get; set; } = string.Empty;

        // BOOKING DETAILS
        public DateTime Date { get; set; }
        public string Time { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;

        // STATUS FLOW
        public string Status { get; set; } = "Pending";

        // PROVIDER (future feature)
        public string ProviderName { get; set; } = string.Empty;
        public string ProviderStatus { get; set; } = "NotAssigned";
    }
}