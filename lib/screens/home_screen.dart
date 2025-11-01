import 'package:flutter/material.dart';
import 'package:curved_navigation_bar/curved_navigation_bar.dart';
import 'package:provider/provider.dart';
import '../config/colors.dart';
import '../data/dummy_data.dart';
import '../models/food_item.dart';
import '../providers/cart_provider.dart';
import '../widgets/food_card.dart';
import '../widgets/shimmer_food_card.dart';
import 'cart_screen.dart';
import 'profile_screen.dart';
import 'search_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _selectedIndex = 0;
  String _selectedCategory = 'Pizza';
  String _sortBy = 'None';
  bool _vegetarianOnly = false;
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    // Simulate loading data
    Future.delayed(const Duration(seconds: 2), () {
      if (mounted) {
        setState(() {
          _isLoading = false;
        });
      }
    });
  }

  void _showFilterDialog() {
    showDialog(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setDialogState) {
          return AlertDialog(
            title: const Text('Filter & Sort'),
            content: SingleChildScrollView(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Sort Options
                  const Text(
                    'Sort By',
                    style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16),
                  ),
                  RadioListTile<String>(
                    title: const Text('None'),
                    value: 'None',
                    groupValue: _sortBy,
                    onChanged: (value) =>
                        setDialogState(() => _sortBy = value!),
                  ),
                  RadioListTile<String>(
                    title: const Text('Price: Low to High'),
                    value: 'PriceLow',
                    groupValue: _sortBy,
                    onChanged: (value) =>
                        setDialogState(() => _sortBy = value!),
                  ),
                  RadioListTile<String>(
                    title: const Text('Price: High to Low'),
                    value: 'PriceHigh',
                    groupValue: _sortBy,
                    onChanged: (value) =>
                        setDialogState(() => _sortBy = value!),
                  ),
                  RadioListTile<String>(
                    title: const Text('Rating'),
                    value: 'Rating',
                    groupValue: _sortBy,
                    onChanged: (value) =>
                        setDialogState(() => _sortBy = value!),
                  ),
                  const Divider(),
                  // Filter Options
                  const Text(
                    'Filters',
                    style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16),
                  ),
                  CheckboxListTile(
                    title: const Text('Vegetarian Only'),
                    value: _vegetarianOnly,
                    onChanged: (value) =>
                        setDialogState(() => _vegetarianOnly = value!),
                  ),
                ],
              ),
            ),
            actions: [
              TextButton(
                onPressed: () {
                  setState(() {
                    _sortBy = 'None';
                    _vegetarianOnly = false;
                  });
                  Navigator.pop(context);
                },
                child: const Text('Clear'),
              ),
              ElevatedButton(
                onPressed: () {
                  setState(() {});
                  Navigator.pop(context);
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.primary,
                ),
                child: const Text('Apply'),
              ),
            ],
          );
        },
      ),
    );
  }

  List<FoodItem> _getFilteredAndSortedItems() {
    var items = DummyData.getItemsByCategory(_selectedCategory);

    // Apply filter
    if (_vegetarianOnly) {
      items = items.where((item) => item.isVegetarian).toList();
    }

    // Apply sort
    switch (_sortBy) {
      case 'PriceLow':
        items.sort((a, b) => a.price.compareTo(b.price));
        break;
      case 'PriceHigh':
        items.sort((a, b) => b.price.compareTo(a.price));
        break;
      case 'Rating':
        items.sort((a, b) => b.rating.compareTo(a.rating));
        break;
    }

    return items;
  }

  Widget _buildHomeTab() {
    return CustomScrollView(
      slivers: [
        // App Bar
        SliverAppBar(
          floating: true,
          backgroundColor: AppColors.primary,
          title: const Text(
            'E Food',
            style: TextStyle(
              fontSize: 24,
              fontWeight: FontWeight.bold,
              color: Colors.white,
            ),
          ),
          actions: [
            IconButton(
              icon: const Icon(Icons.search, color: Colors.white),
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const SearchScreen()),
                );
              },
            ),
            IconButton(
              icon: const Icon(Icons.filter_list, color: Colors.white),
              onPressed: () => _showFilterDialog(),
            ),
          ],
        ),

        // Categories
        SliverToBoxAdapter(
          child: Container(
            color: AppColors.background,
            padding: const EdgeInsets.symmetric(vertical: 16),
            child: SizedBox(
              height: 40,
              child: ListView.builder(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 16),
                itemCount: DummyData.categories.length,
                itemBuilder: (context, index) {
                  final category = DummyData.categories[index];
                  final isSelected = category == _selectedCategory;
                  return Padding(
                    padding: const EdgeInsets.only(right: 12),
                    child: ChoiceChip(
                      label: Text(category),
                      selected: isSelected,
                      onSelected: (selected) {
                        if (selected) {
                          setState(() {
                            _selectedCategory = category;
                          });
                        }
                      },
                      selectedColor: AppColors.primary,
                      backgroundColor: AppColors.surface,
                      labelStyle: TextStyle(
                        color: isSelected
                            ? Colors.white
                            : AppColors.textSecondary,
                        fontWeight: isSelected
                            ? FontWeight.w600
                            : FontWeight.normal,
                      ),
                    ),
                  );
                },
              ),
            ),
          ),
        ),

        // Food Grid
        SliverPadding(
          padding: const EdgeInsets.all(16),
          sliver: _isLoading
              ? SliverGrid(
                  gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: 2,
                    crossAxisSpacing: 16,
                    mainAxisSpacing: 16,
                    childAspectRatio: 0.68,
                  ),
                  delegate: SliverChildBuilderDelegate(
                    (context, index) => const ShimmerFoodCard(),
                    childCount: 6, // Show 6 shimmer cards while loading
                  ),
                )
              : SliverGrid(
                  gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: 2,
                    crossAxisSpacing: 16,
                    mainAxisSpacing: 16,
                    childAspectRatio: 0.68,
                  ),
                  delegate: SliverChildBuilderDelegate((context, index) {
                    final items = _getFilteredAndSortedItems();
                    if (index >= items.length) return null;
                    return FoodCard(food: items[index]);
                  }, childCount: _getFilteredAndSortedItems().length),
                ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      body: IndexedStack(
        index: _selectedIndex,
        children: [_buildHomeTab(), const CartScreen(), const ProfileScreen()],
      ),
      bottomNavigationBar: CurvedNavigationBar(
        index: _selectedIndex,
        height: 60,
        backgroundColor: AppColors.background,
        color: AppColors.primary,
        buttonBackgroundColor: AppColors.primary,
        animationDuration: const Duration(milliseconds: 300),
        items: [
          const Icon(Icons.home, size: 28, color: Colors.white),
          Consumer<CartProvider>(
            builder: (context, cart, child) {
              return Stack(
                clipBehavior: Clip.none,
                children: [
                  const Icon(
                    Icons.shopping_cart,
                    size: 28,
                    color: Colors.white,
                  ),
                  if (cart.totalItemQuantity > 0)
                    Positioned(
                      right: -8,
                      top: -8,
                      child: Container(
                        padding: const EdgeInsets.all(4),
                        decoration: const BoxDecoration(
                          color: AppColors.error,
                          shape: BoxShape.circle,
                        ),
                        constraints: const BoxConstraints(
                          minWidth: 20,
                          minHeight: 20,
                        ),
                        child: Text(
                          cart.totalItemQuantity.toString(),
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 10,
                            fontWeight: FontWeight.bold,
                          ),
                          textAlign: TextAlign.center,
                        ),
                      ),
                    ),
                ],
              );
            },
          ),
          const Icon(Icons.person, size: 28, color: Colors.white),
        ],
        onTap: (index) {
          setState(() {
            _selectedIndex = index;
          });
        },
      ),
    );
  }
}
