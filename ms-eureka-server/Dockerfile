# Etapa 1: Build
FROM registry.access.redhat.com/ubi9/openjdk-21:1.23 AS build
USER root
RUN groupadd --gid 1001 appuser && useradd --uid 1001 --gid 1001 -m appuser
WORKDIR /app
RUN chown -R appuser:appuser /app
USER appuser

# Copiar poms
COPY --chown=appuser:appuser pom.xml .
COPY --chown=appuser:appuser common/pom.xml ./common/
COPY --chown=appuser:appuser ms-customers/pom.xml ./ms-customers/
COPY --chown=appuser:appuser ms-products/pom.xml ./ms-products/
COPY --chown=appuser:appuser ms-orders/pom.xml ./ms-orders/
COPY --chown=appuser:appuser ms-config-server/pom.xml ./ms-config-server/
COPY --chown=appuser:appuser ms-gateway/pom.xml ./ms-gateway/
COPY --chown=appuser:appuser ms-eureka-server/pom.xml ./ms-eureka-server/

RUN mvn dependency:go-offline

# Copiar fuentes
COPY --chown=appuser:appuser common/src ./common/src
COPY --chown=appuser:appuser ms-eureka-server/src ./ms-eureka-server/src

# Construir módulo
RUN mvn -am -pl ms-eureka-server clean package -DskipTests

# Etapa 2: Imagen Final
FROM registry.access.redhat.com/ubi9/openjdk-21:1.23
USER root
RUN groupadd --gid 1001 appuser && useradd --uid 1001 --gid 1001 -m appuser
WORKDIR /app
COPY --from=build --chown=appuser:appuser /app/ms-eureka-server/target/*.jar app.jar
USER appuser

EXPOSE 8761
ENTRYPOINT ["java", "-jar", "/app/app.jar"]