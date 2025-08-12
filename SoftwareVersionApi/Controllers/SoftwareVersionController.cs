using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using SoftwareVersionApi.Business.Interfaces;

namespace SoftwareVersionApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SoftwareVersionController : ControllerBase
    {
        private readonly ILogger<SoftwareVersionController> _logger;
        private readonly ISoftwareManager _softwareManager;

        public SoftwareVersionController(ISoftwareManager softwareManager, ILogger<SoftwareVersionController> logger)
        {
            _logger = logger;
            _softwareManager = softwareManager;
        }

        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult SearchVersion([FromQuery] string? version = null)
        {
            var filteredSoftware = _softwareManager.SearchSoftwareVersion(version);
            
            if(filteredSoftware == null)
            {
                return BadRequest(new { message = "Invalid version format. Please provide a valid version number." });
            }

            if (filteredSoftware.Count == 0)
            {
                return NotFound(new { message = "No software versions found matching the criteria." });
            }

            return Ok(filteredSoftware);
        }
    }
}
