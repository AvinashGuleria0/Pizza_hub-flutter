import 'food_item.dart';

class CartItem {
  final String id;
  final FoodItem food;
  int quantity;

  CartItem({required this.id, required this.food, this.quantity = 1});

  double get totalPrice => food.price * quantity;
}
