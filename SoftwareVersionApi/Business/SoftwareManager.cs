using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http.HttpResults;
using SoftwareVersionApi.Business.Interfaces;
using SoftwareVersionApi.Data.Interfaces;
using SoftwareVersionApi.Data.Models;
using Microsoft.Extensions.Logging;

namespace SoftwareVersionApi.Business
{
    public class SoftwareManager : ISoftwareManager
    {
        private List<Software> _softwareList;

        public SoftwareManager(ISoftwareData softwareData)
        {
           _softwareList = softwareData.GetAllSoftware();
        }

        public List<Software> SearchSoftwareVersion(string? version)
        {
            if(version == null)
            {
                // we don't filter, just return all software
                return _softwareList; 
            }

            var filteredList = new List<Software>();

            if(!TryParseVersion(version, out var versionToEvaluate))
            {
                return null; // Invalid version format
            }

            foreach (var item in _softwareList)
            {
                if(!TryParseVersion(item.Version, out var softwareVersion))
                {
                    return null;
                }

                if(softwareVersion.CompareTo(versionToEvaluate) >= 0)
                {
                    filteredList.Add(item);
                }
            }

            return filteredList;
        }

        public bool TryParseVersion(string version, out (int, int, int, int, int) result)
        {
            try
            {
                var split = version.Split('.').Where(x => !string.IsNullOrWhiteSpace(x)).Select(int.Parse).ToList();

                result =  (
                    split.ElementAtOrDefault(0)
                    , split.ElementAtOrDefault(1)
                    , split.ElementAtOrDefault(2)
                    , split.ElementAtOrDefault(3)
                    , split.ElementAtOrDefault(4));

                return true;
            }
            catch
            {
                result = default;
                return false;
            }
        }
    }
}
