using EmployeeManagementAPI.Entities;

namespace EmployeeManagementAPI.Services;

public interface ITokenService
{
    string CreateToken(User user);
}
