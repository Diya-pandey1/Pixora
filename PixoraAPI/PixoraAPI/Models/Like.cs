namespace PixoraAPI.Models
{
    public class Like
    {
        public int Id { get; set; }

        public int UserId { get; set; }
        public User User { get; set; }

        public int PinId { get; set; }
        public Pin Pin { get; set; }
    }
}
