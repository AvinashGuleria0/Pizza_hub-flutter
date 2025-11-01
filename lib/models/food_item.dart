class FoodItem {
  final String id;
  final String name;
  final String description;
  final double price;
  final String imageUrl;
  final double rating;
  final String category;
  final int reviewCount;
  final int calories;
  final double protein;
  final double carbs;
  final double fat;
  final bool isVegetarian;
  final List<String> allergens;

  FoodItem({
    required this.id,
    required this.name,
    required this.description,
    required this.price,
    required this.imageUrl,
    required this.rating,
    required this.category,
    this.reviewCount = 0,
    this.calories = 0,
    this.protein = 0,
    this.carbs = 0,
    this.fat = 0,
    this.isVegetarian = false,
    this.allergens = const [],
  });
}
