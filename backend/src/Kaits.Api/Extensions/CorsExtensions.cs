namespace Kaits.Api.Extensions;

public static class CorsExtensions
{
    public static IServiceCollection AddCorsDevelopment(this IServiceCollection services)
    {
        services.AddCors(options => options.AddPolicy("AllowFrontendDev", policy => policy.WithOrigins("http://localhost:5173", "http://localhost:3000")
                      .AllowAnyHeader()
                      .AllowAnyMethod()));

        return services;
    }
    public static IApplicationBuilder UseCorsDevelopment(this WebApplication app)
    {
        app.UseCors("AllowFrontendDev");

        return app;
    }
}
