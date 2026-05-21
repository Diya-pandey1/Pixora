namespace PixoraAPI.DTOs
{
    // What user sends when creating a pin
    public class CreatePinDto
    {
        public string Title { get; set; }
        public string Description { get; set; }
        public string ImageUrl { get; set; }
        public int CategoryId { get; set; }
    }

    // What we send back when showing a pin
    public class PinResponseDto
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string ImageUrl { get; set; }
        public string CategoryName { get; set; }
        public string UserName { get; set; }
        public string UserProfileImage { get; set; }
        public int UserId { get; set; }
        public int LikesCount { get; set; }
        public int CommentsCount { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}