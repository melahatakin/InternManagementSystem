namespace InternSystem.Core.Entities
{
    // DİKKAT: : BaseEntity KISMI EKLENDİ
    public class User : BaseEntity
    {
        public string Username { get; set; }
        public string PasswordHash { get; set; }
        public string PasswordSalt { get; set; }
        public string Role { get; set; }
    }
}