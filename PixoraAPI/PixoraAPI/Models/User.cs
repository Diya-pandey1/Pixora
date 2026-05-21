using System.Net.NetworkInformation;

namespace PixoraAPI.Models
{
    public class User
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public string? Email { get; set; }
        public string? PasswordHash { get; set; }
        public string? Bio { get; set; }
        public string? ProfileImage { get; set; }

        public ICollection<Pin> Pins { get; set; } = new List<Pin>();
        public ICollection<Follow> Followers { get; set; } = new List<Follow>();
        public ICollection<Follow> Following { get; set; } = new List<Follow>();
        public ICollection<Like> Likes { get; set; } = new List<Like>();
        public ICollection<Comment> Comments { get; set; } = new List<Comment>();
        public ICollection<SavedPin> SavedPins { get; set; } = new List<SavedPin>();
    }
}
