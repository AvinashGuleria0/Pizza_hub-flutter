import '../models/food_item.dart';

class DummyData {
  // Categories
  static const List<String> categories = [
    'Pizza',
    'Burgers',
    'Drinks',
    'Desserts',
  ];

  // Food Items
  static final List<FoodItem> foodItems = [
    // Pizzas
    FoodItem(
      id: 'p1',
      name: 'Margherita Pizza',
      description: 'Classic pizza with fresh mozzarella, tomatoes, and basil',
      price: 12.99,
      imageUrl:
          'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800',
      rating: 4.5,
      category: 'Pizza',
      reviewCount: 128,
      calories: 250,
      protein: 12.5,
      carbs: 32.0,
      fat: 8.5,
      isVegetarian: true,
      allergens: ['Gluten', 'Dairy'],
    ),
    FoodItem(
      id: 'p2',
      name: 'Pepperoni Pizza',
      description: 'Loaded with pepperoni and extra cheese',
      price: 14.99,
      imageUrl:
          'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800',
      rating: 4.8,
      category: 'Pizza',
      reviewCount: 245,
      calories: 310,
      protein: 15.0,
      carbs: 35.0,
      fat: 12.5,
      isVegetarian: false,
      allergens: ['Gluten', 'Dairy'],
    ),
    FoodItem(
      id: 'p3',
      name: 'Vegetarian Pizza',
      description: 'Fresh vegetables with mozzarella cheese',
      price: 13.49,
      imageUrl:
          'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=800',
      rating: 4.3,
      category: 'Pizza',
      reviewCount: 89,
      calories: 220,
      protein: 10.0,
      carbs: 30.0,
      fat: 7.0,
      isVegetarian: true,
      allergens: ['Gluten', 'Dairy'],
    ),
    FoodItem(
      id: 'p4',
      name: 'BBQ Chicken Pizza',
      description: 'Grilled chicken with BBQ sauce and onions',
      price: 15.99,
      imageUrl:
          'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
      rating: 4.7,
      category: 'Pizza',
      reviewCount: 167,
      calories: 340,
      protein: 18.0,
      carbs: 38.0,
      fat: 13.0,
      isVegetarian: false,
      allergens: ['Gluten', 'Dairy'],
    ),
    FoodItem(
      id: 'p5',
      name: 'Hawaiian Pizza',
      description: 'Ham and pineapple with mozzarella',
      price: 14.49,
      imageUrl:
          'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800',
      rating: 4.2,
      category: 'Pizza',
      reviewCount: 92,
      calories: 280,
      protein: 13.5,
      carbs: 34.0,
      fat: 10.0,
      isVegetarian: false,
      allergens: ['Gluten', 'Dairy'],
    ),

    // Burgers
    FoodItem(
      id: 'b1',
      name: 'Classic Burger',
      description: 'Beef patty with lettuce, tomato, and special sauce',
      price: 8.99,
      imageUrl:
          'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
      rating: 4.6,
      category: 'Burgers',
      reviewCount: 203,
      calories: 450,
      protein: 25.0,
      carbs: 42.0,
      fat: 18.0,
      isVegetarian: false,
      allergens: ['Gluten', 'Dairy'],
    ),
    FoodItem(
      id: 'b2',
      name: 'Cheese Burger',
      description: 'Double cheese with beef patty and pickles',
      price: 9.99,
      imageUrl:
          'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800',
      rating: 4.7,
      category: 'Burgers',
      reviewCount: 189,
      calories: 520,
      protein: 28.0,
      carbs: 45.0,
      fat: 22.0,
      isVegetarian: false,
      allergens: ['Gluten', 'Dairy'],
    ),
    FoodItem(
      id: 'b3',
      name: 'Chicken Burger',
      description: 'Crispy chicken with mayo and fresh lettuce',
      price: 8.49,
      imageUrl:
          'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800',
      rating: 4.4,
      category: 'Burgers',
      reviewCount: 134,
      calories: 400,
      protein: 22.0,
      carbs: 40.0,
      fat: 15.0,
      isVegetarian: false,
      allergens: ['Gluten', 'Dairy', 'Egg'],
    ),

    // Drinks
    FoodItem(
      id: 'd1',
      name: 'Coca Cola',
      description: 'Classic refreshing cola drink',
      price: 2.49,
      imageUrl:
          'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800',
      rating: 4.5,
      category: 'Drinks',
      reviewCount: 456,
      calories: 140,
      protein: 0,
      carbs: 39.0,
      fat: 0,
      isVegetarian: true,
      allergens: [],
    ),
    FoodItem(
      id: 'd2',
      name: 'Orange Juice',
      description: 'Freshly squeezed orange juice',
      price: 3.99,
      imageUrl:
          'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800',
      rating: 4.6,
      category: 'Drinks',
      reviewCount: 287,
      calories: 110,
      protein: 2.0,
      carbs: 26.0,
      fat: 0.5,
      isVegetarian: true,
      allergens: [],
    ),
    FoodItem(
      id: 'd3',
      name: 'Iced Coffee',
      description: 'Cold brew coffee with ice',
      price: 4.49,
      imageUrl:
          'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800',
      rating: 4.8,
      category: 'Drinks',
      reviewCount: 312,
      calories: 80,
      protein: 1.0,
      carbs: 15.0,
      fat: 2.5,
      isVegetarian: true,
      allergens: ['Dairy'],
    ),

    // Desserts
    FoodItem(
      id: 'ds1',
      name: 'Chocolate Cake',
      description: 'Rich chocolate cake with frosting',
      price: 5.99,
      imageUrl:
          'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
      rating: 4.9,
      category: 'Desserts',
      reviewCount: 421,
      calories: 450,
      protein: 5.0,
      carbs: 58.0,
      fat: 22.0,
      isVegetarian: true,
      allergens: ['Gluten', 'Dairy', 'Egg'],
    ),
    FoodItem(
      id: 'ds2',
      name: 'Ice Cream Sundae',
      description: 'Vanilla ice cream with chocolate sauce',
      price: 4.99,
      imageUrl:
          'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800',
      rating: 4.7,
      category: 'Desserts',
      reviewCount: 298,
      calories: 320,
      protein: 6.0,
      carbs: 42.0,
      fat: 15.0,
      isVegetarian: true,
      allergens: ['Dairy'],
    ),
    FoodItem(
      id: 'ds3',
      name: 'Cheesecake',
      description: 'Creamy New York style cheesecake',
      price: 6.49,
      imageUrl:
          'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=800',
      rating: 4.8,
      category: 'Desserts',
      reviewCount: 356,
      calories: 400,
      protein: 7.0,
      carbs: 45.0,
      fat: 20.0,
      isVegetarian: true,
      allergens: ['Gluten', 'Dairy', 'Egg'],
    ),

    // Desserts
    FoodItem(
      id: 'ds1',
      name: 'Chocolate Cake',
      description: 'Rich chocolate cake with frosting',
      price: 5.99,
      imageUrl:
          'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
      rating: 4.9,
      category: 'Desserts',
      reviewCount: 421,
    ),
    FoodItem(
      id: 'ds2',
      name: 'Ice Cream Sundae',
      description: 'Vanilla ice cream with chocolate sauce',
      price: 4.99,
      imageUrl:
          'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800',
      rating: 4.7,
      category: 'Desserts',
      reviewCount: 298,
    ),
    FoodItem(
      id: 'ds3',
      name: 'Cheesecake',
      description: 'Creamy New York style cheesecake',
      price: 6.49,
      imageUrl:
          'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=800',
      rating: 4.8,
      category: 'Desserts',
      reviewCount: 356,
    ),
  ];

  // Get items by category
  static List<FoodItem> getItemsByCategory(String category) {
    if (category == 'All') return foodItems;
    return foodItems.where((item) => item.category == category).toList();
  }
}
