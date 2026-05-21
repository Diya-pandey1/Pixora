namespace PixoraAPI.DTOs
{
    // What user sends when registering
    public class RegisterDto
    {
        public string Name { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
    }

    // What user sends when logging in
    public class LoginDto
    {
        public string Email { get; set; }
        public string Password { get; set; }
    }

    // What we send back after login
    public class LoginResponseDto
    {
        public string Token { get; set; }
        public string Name { get; set; }
        public int UserId { get; set; }
        public string ProfileImage { get; set; }
    }
}

