# Starts Spring Boot backend using portable Maven (no system Maven required)
Set-Location "D:\Chandigarh University\SEM 2\MiniProjects\AIP\backend"
# Clean old compiled classes first (important when Java version changed)
& "D:\Chandigarh University\SEM 2\MiniProjects\AIP\tools\apache-maven-3.9.9\bin\mvn.cmd" clean spring-boot:run
