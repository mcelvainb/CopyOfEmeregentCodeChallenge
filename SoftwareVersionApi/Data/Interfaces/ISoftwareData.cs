using SoftwareVersionApi.Data.Models;

namespace SoftwareVersionApi.Data.Interfaces
{
    public interface ISoftwareData
    {
        List<Software> GetAllSoftware();
    }
}
