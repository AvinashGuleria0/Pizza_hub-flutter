import 'cart_item.dart';

class Order {
  final String id;
  final List<CartItem> items;
  final double total;
  final DateTime date;
  final String status;
  final String address;
  final String paymentMethod;

  Order({
    required this.id,
    required this.items,
    required this.total,
    required this.date,
    required this.status,
    required this.address,
    required this.paymentMethod,
  });

  // Convert to JSON for storage
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'items': items
          .map(
            (item) => {
              'foodId': item.food.id,
              'foodName': item.food.name,
              'foodPrice': item.food.price,
              'foodImage': item.food.imageUrl,
              'quantity': item.quantity,
            },
          )
          .toList(),
      'total': total,
      'date': date.toIso8601String(),
      'status': status,
      'address': address,
      'paymentMethod': paymentMethod,
    };
  }

  // Create from JSON
  static Order fromJson(Map<String, dynamic> json) {
    return Order(
      id: json['id'],
      items: [], // We'll keep it simple for now
      total: json['total'],
      date: DateTime.parse(json['date']),
      status: json['status'],
      address: json['address'],
      paymentMethod: json['paymentMethod'],
    );
  }
}
