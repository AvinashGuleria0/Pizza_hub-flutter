import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';
import '../models/order.dart';
import '../models/cart_item.dart';

class OrderProvider extends ChangeNotifier {
  final List<Order> _orders = [];

  List<Order> get orders => _orders;

  int get orderCount => _orders.length;

  double get totalSpent {
    return _orders.fold(0, (sum, order) => sum + order.total);
  }

  // Add new order
  Future<void> addOrder(
    List<CartItem> cartItems,
    double total,
    String address,
    String paymentMethod,
  ) async {
    final order = Order(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      items: cartItems,
      total: total,
      date: DateTime.now(),
      status: 'Delivered', // For demo purposes
      address: address,
      paymentMethod: paymentMethod,
    );

    _orders.insert(0, order);
    await _saveOrders();
    notifyListeners();
  }

  // Load orders from SharedPreferences
  Future<void> loadOrders() async {
    final prefs = await SharedPreferences.getInstance();
    final ordersJson = prefs.getString('orders');
    if (ordersJson != null) {
      final List<dynamic> decoded = json.decode(ordersJson);
      _orders.clear();
      _orders.addAll(decoded.map((item) => Order.fromJson(item)).toList());
      notifyListeners();
    }
  }

  // Save orders to SharedPreferences
  Future<void> _saveOrders() async {
    final prefs = await SharedPreferences.getInstance();
    final ordersJson = json.encode(_orders.map((o) => o.toJson()).toList());
    await prefs.setString('orders', ordersJson);
  }

  // Get orders analytics
  Map<String, int> getCategoryStats() {
    Map<String, int> stats = {};
    for (var order in _orders) {
      for (var item in order.items) {
        stats[item.food.category] =
            (stats[item.food.category] ?? 0) + item.quantity;
      }
    }
    return stats;
  }

  // Get most ordered items
  List<MapEntry<String, int>> getMostOrderedItems() {
    Map<String, int> itemCounts = {};
    for (var order in _orders) {
      for (var item in order.items) {
        itemCounts[item.food.name] =
            (itemCounts[item.food.name] ?? 0) + item.quantity;
      }
    }
    var sorted = itemCounts.entries.toList()
      ..sort((a, b) => b.value.compareTo(a.value));
    return sorted.take(5).toList();
  }

  // Get monthly spending
  Map<String, double> getMonthlySpending() {
    Map<String, double> spending = {};
    for (var order in _orders) {
      final month =
          '${order.date.year}-${order.date.month.toString().padLeft(2, '0')}';
      spending[month] = (spending[month] ?? 0) + order.total;
    }
    return spending;
  }
}
