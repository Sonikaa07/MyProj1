package com.springdemo.backend.cart;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:3000")
public class CartController {
    private final CartService service;

    public CartController(CartService service) {
        this.service = service;
    }

    @GetMapping
    public Map<String, Object> getCart() {
        List<CartItem> items = service.getItems();
        Map<String, Object> out = new HashMap<>();
        out.put("items", items);
        return out;
    }

    @PostMapping("/items")
    public ResponseEntity<CartItem> addItem(@RequestBody CartItem item) {
        CartItem created = service.addItem(item);
        return ResponseEntity.created(URI.create("/api/cart/items/" + created.getId())).body(created);
    }

    @PutMapping("/items/{id}")
    public ResponseEntity<CartItem> updateItem(@PathVariable String id, @RequestBody CartItem item) {
        return service.updateItem(id, item)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/items/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable String id) {
        boolean removed = service.removeItem(id);
        return removed ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> clearCart() {
        service.clear();
        return ResponseEntity.noContent().build();
    }
}
