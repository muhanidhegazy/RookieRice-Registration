using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Service.Response
{
    public class GeneralResponse <T>
    {
        [JsonProperty("message")]
        public string Message { get; set; }

        [JsonProperty("resource")]
        public T Resource { get; set; }
        public bool Success { get; set; }



        public GeneralResponse(T resource, string message, bool success)
        {
            Success = success;
            Message = message;
            Resource = resource;
        }
        public GeneralResponse(T resource)
        {
            Success = true;
            Message = string.Empty;
            Resource = resource;
        }
        public GeneralResponse()
        {
        }
    }
}
