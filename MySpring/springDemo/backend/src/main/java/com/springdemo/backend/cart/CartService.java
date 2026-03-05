package com.springdemo.backend.cart;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class CartService {
    private final List<CartItem> items = new ArrayList<>();

    public synchronized List<CartItem> getItems() {
        return new ArrayList<>(items);
    }

    public synchronized CartItem addItem(CartItem item) {
        // if exists, increase quantity
        Optional<CartItem> existing = items.stream().filter(i -> i.getId().equals(item.getId())).findFirst();
        if (existing.isPresent()) {
            CartItem e = existing.get();
            e.setQuantity(e.getQuantity() + item.getQuantity());
            return e;
        }
        items.add(item);
        return item;
    }

    public synchronized Optional<CartItem> updateItem(String id, CartItem updated) {
        for (int i = 0; i < items.size(); i++) {
            if (items.get(i).getId().equals(id)) {
                items.set(i, updated);
                return Optional.of(updated);
            }
        }
        return Optional.empty();
    }

    public synchronized boolean removeItem(String id) {
        return items.removeIf(i -> i.getId().equals(id));
    }

    public synchronized void clear() {
        items.clear();
    }
}
