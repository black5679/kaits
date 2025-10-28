# See https://aka.ms/customizecontainer to learn how to customize your debug container and how Visual Studio uses this Dockerfile to build your images for faster debugging.

# This stage is used when running from VS in fast mode (Default for Debug configuration)
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS base
USER $APP_UID
WORKDIR /app
EXPOSE 8080
EXPOSE 8081


# This stage is used to build the service project
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
ARG BUILD_CONFIGURATION=Release
WORKDIR /src
COPY ["Directory.Packages.props", "."]
COPY ["Directory.Build.props", "."]
COPY ["src/Kaits.Api/Kaits.Api.csproj", "src/Kaits.Api/"]
COPY ["src/Kaits.Infrastructure/Kaits.Infrastructure.csproj", "src/Kaits.Infrastructure/"]
COPY ["src/Kaits.Application/Kaits.Application.csproj", "src/Kaits.Application/"]
COPY ["src/Kaits.Domain/Kaits.Domain.csproj", "src/Kaits.Domain/"]
COPY ["src/Kaits.SharedKernel/Kaits.SharedKernel.csproj", "src/Kaits.SharedKernel/"]
RUN dotnet restore "./src/Kaits.Api/Kaits.Api.csproj"
COPY . .
WORKDIR "/src/src/Kaits.Api"
RUN dotnet build "./Kaits.Api.csproj" -c $BUILD_CONFIGURATION -o /app/build

# This stage is used to publish the service project to be copied to the final stage
FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "./Kaits.Api.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

# This stage is used in production or when running from VS in regular mode (Default when not using the Debug configuration)
FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "Kaits.Api.dll"]
