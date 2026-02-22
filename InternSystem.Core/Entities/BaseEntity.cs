using System;

namespace InternSystem.Core.Entities
{
    public class BaseEntity
    {
        public int Id { get; set; }
        //İleride kayıt tarihi atabiliriz kalsın.
        public DateTime CreatedDate { get; set; } = DateTime.Now;
        public DateTime? UpdatedDate { get; set; }
        public bool IsDeleted { get; set; } = false;
    }
}