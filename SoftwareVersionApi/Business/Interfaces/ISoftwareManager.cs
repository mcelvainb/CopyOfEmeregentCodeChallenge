using SoftwareVersionApi.Data.Models;

namespace SoftwareVersionApi.Business.Interfaces
{
    public interface ISoftwareManager
    {
        List<Software> SearchSoftwareVersion(string? version);
    }
}
