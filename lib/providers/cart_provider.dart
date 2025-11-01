import 'package:flutter/material.dart';
import '../models/cart_item.dart';
import '../models/food_item.dart';

class CartProvider extends ChangeNotifier {
  final List<CartItem> _items = [];

  List<CartItem> get items => _items;

  int get itemCount => _items.length;

  int get totalItemQuantity {
    return _items.fold(0, (sum, item) => sum + item.quantity);
  }

  double get subtotal {
    return _items.fold(0, (sum, item) => sum + item.totalPrice);
  }

  double get deliveryFee => subtotal > 0 ? 2.99 : 0;

  double get total => subtotal + deliveryFee;

  // Add item to cart
  void addItem(FoodItem food, int quantity) {
    // Check if item already exists
    final existingIndex = _items.indexWhere((item) => item.food.id == food.id);

    if (existingIndex >= 0) {
      // Update quantity
      _items[existingIndex].quantity += quantity;
    } else {
      // Add new item
      _items.add(
        CartItem(id: DateTime.now().toString(), food: food, quantity: quantity),
      );
    }
    notifyListeners();
  }

  // Remove item from cart
  void removeItem(String cartItemId) {
    _items.removeWhere((item) => item.id == cartItemId);
    notifyListeners();
  }

  // Update quantity
  void updateQuantity(String cartItemId, int newQuantity) {
    if (newQuantity <= 0) {
      removeItem(cartItemId);
      return;
    }

    final index = _items.indexWhere((item) => item.id == cartItemId);
    if (index >= 0) {
      _items[index].quantity = newQuantity;
      notifyListeners();
    }
  }

  // Clear cart
  void clear() {
    _items.clear();
    notifyListeners();
  }

  // Check if item is in cart
  bool isInCart(String foodId) {
    return _items.any((item) => item.food.id == foodId);
  }

  // Get quantity of specific food item
  int getQuantity(String foodId) {
    final item = _items.firstWhere(
      (item) => item.food.id == foodId,
      orElse: () => CartItem(
        id: '',
        food: FoodItem(
          id: '',
          name: '',
          description: '',
          price: 0,
          imageUrl: '',
          rating: 0,
          category: '',
        ),
        quantity: 0,
      ),
    );
    return item.quantity;
  }
}
