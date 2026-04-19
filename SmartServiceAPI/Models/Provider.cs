namespace SmartServiceAPI.Models
{
    public class Provider
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string ServiceType { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;
    }
}