# 🚀 Comment lancer le projet localement

## 📋 Prérequis

1. **Java 21** (OpenJDK ou Eclipse Temurin)
2. **Maven 3.9+**
3. **Node.js 18+**
4. **PostgreSQL 15**
5. **Redis 7** (optionnel pour le cache)

---

## 🗄️ Base de données

### Démarrer PostgreSQL
```bash
# Avec Docker
docker run -d --name postgres-dev \
  -e POSTGRES_DB=etudiantsdb \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  postgres:15

# Ou installer PostgreSQL localement
```

### Démarrer Redis (optionnel)
```bash
# Avec Docker
docker run -d --name redis-dev -p 6379:6379 redis:7-alpine
```

---

## 🏗️ Lancement des Services

### 1. Eureka Server (Port 8761)
```bash
cd eureka-server
mvn spring-boot:run
```

### 2. Etudiant Service (Port 8081)
```bash
cd api-spring-boot
mvn spring-boot:run
```

### 3. Grading Service (Port 8082)
```bash
cd grading-service
mvn spring-boot:run
```

### 4. API Gateway (Port 8080)
```bash
cd api-gateway
mvn spring-boot:run
```

### 5. Frontend Next.js (Port 3000)
```bash
cd frontend
npm install
npm run dev
```

---

## 🔗 Ordre de démarrage important

1. **PostgreSQL** doit être démarré en premier
2. **Eureka Server** (port 8761)
3. **Etudiant Service** (port 8081)
4. **Grading Service** (port 8082)
5. **API Gateway** (port 8080)
6. **Frontend** (port 3000)

---

## 🌐 Accès aux services

| Service | URL | Description |
|---------|-----|-------------|
| Eureka Dashboard | http://localhost:8761 | Service discovery |
| API Gateway | http://localhost:8080 | Point d'entrée unique |
| Etudiant Service Direct | http://localhost:8081 | Service étudiants |
| Grading Service Direct | http://localhost:8082 | Service notes |
| Frontend Web | http://localhost:3000 | Interface web |
| API Documentation | http://localhost:8080/api/etudiants/swagger-ui.html | Swagger UI |

---

## 📱 Application Mobile

Pour lancer l'application mobile Flutter :

```bash
cd mobile_app
flutter pub get
flutter run
```

---

## 🔧 Vérification

### Vérifier Eureka
Ouvrez http://localhost:8761 et vérifiez que les services sont enregistrés :
- ETUDIENT-SERVICE
- GRADING-SERVICE  
- API-GATEWAY

### Tester l'API Gateway
```bash
# Lister les étudiants
curl http://localhost:8080/api/etudiants

# Lister les notes
curl http://localhost:8080/api/notes
```

---

## 🐛 Problèmes courants

### Port déjà utilisé
```bash
# Trouver le processus sur un port
netstat -ano | findstr :8080

# Tuer le processus
taskkill /PID <PID> /F
```

### Maven ne fonctionne pas
Téléchargez Maven depuis https://maven.apache.org/download.cgi et configurez MAVEN_HOME

### Problèmes de dépendances
```bash
# Nettoyer et recompiler
mvn clean install
```

---

## 🎯 Test rapide

1. Ouvrez http://localhost:3000 dans votre navigateur
2. Vous devriez voir l'interface de gestion des étudiants
3. Essayez d'ajouter un étudiant et un département
4. Vérifiez que tout fonctionne via l'API Gateway

---

## 📊 Monitoring

- **Eureka Dashboard**: http://localhost:8761
- **Health Checks**: http://localhost:8080/actuator/health
- **Swagger UI**: http://localhost:8080/api/etudiants/swagger-ui.html

---

**🎉 Votre architecture microservices est prête !**
