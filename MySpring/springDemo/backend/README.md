# SpringDemo Backend

A minimal Spring Boot backend providing a simple in-memory cart API.

Run with Maven:

Windows cmd:

```
cd backend
mvn spring-boot:run
```

The API endpoints:
- GET /api/cart -> { items: [...] }
- POST /api/cart/items -> create item (body: { id, name, quantity })
- PUT /api/cart/items/{id} -> update item
- DELETE /api/cart/items/{id} -> remove item
- DELETE /api/cart -> clear cart

CORS is enabled for http://localhost:3000 (development React).
