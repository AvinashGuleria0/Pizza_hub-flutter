


https://github.com/user-attachments/assets/94bd3da4-86bf-44e3-892a-9ec566b99141



# 🍕 E Food

A minimalist Flutter food delivery app focused on the core user journey: browsing, cart management, and checkout—with smooth animations and clean UI.

## ✨ Features

- **Beautiful UI**: Clean, modern design with blue (#0384e5) theme
- **Smooth Animations**: Lottie animations, hero transitions, and confetti effects
- **Easy Navigation**: Curved bottom navigation bar
- **Cart Management**: Add, remove, and update quantities
- **Categories**: Pizza, Burgers, Drinks, and Desserts
- **Network Images**: Real food images from Unsplash
- **Simple State Management**: Using Provider for cart state

## 📱 Screens

1. **Splash Screen** - Animated logo with auto-navigation
2. **Welcome Screen** - Get started with Lottie animation
3. **Home Screen** - Browse food by categories
4. **Food Detail** - View details with hero animation
5. **Cart Screen** - Manage your cart items
6. **Checkout Screen** - Place your order
7. **Order Success** - Confirmation with confetti
8. **Profile Screen** - User profile and settings

## 🚀 Getting Started

### Prerequisites

- Flutter SDK (3.9.2 or higher)
- Dart SDK
- Android Studio / VS Code
- An Android/iOS device or emulator

### Installation

1. Clone the repository:
```bash
cd e_food
```

2. Install dependencies:
```bash
flutter pub get
```

3. Run the app:
```bash
flutter run
```

## 📦 Dependencies

```yaml
dependencies:
  provider: ^6.1.1           # State management
  google_fonts: ^6.1.0       # Typography
  lottie: ^3.0.0            # Animations
  flutter_animate: ^4.5.0    # Micro-animations
  confetti: ^0.7.0          # Confetti effect
  curved_navigation_bar: ^1.0.6  # Bottom nav
  shimmer: ^3.0.0           # Loading effect
  shared_preferences: ^2.2.2 # Local storage
```

## 🎨 Design System

### Colors
- **Primary**: #0384e5 (Blue)
- **Background**: #FAFAFA
- **Surface**: #FFFFFF
- **Success**: #4CAF50
- **Error**: #F44336

### Typography
- **Font**: Poppins (via Google Fonts)

## 🏗️ Project Structure

```
lib/
├── config/          # Colors, constants, routes
├── data/            # Dummy data
├── models/          # Data models
├── providers/       # State management
├── screens/         # All app screens
├── widgets/         # Reusable widgets
└── main.dart        # App entry point
```

## 🔄 User Flow

```
Splash → Welcome → Home → Food Detail → Cart → Checkout → Success
```

## 🎯 Key Features

### Home Screen
- Category filtering (Pizza, Burgers, Drinks, Desserts)
- Grid view of food items
- Quick add to cart from cards

### Cart Management
- Update quantities
- Remove items
- See price breakdown
- Empty cart animation

### Animations
- Lottie splash animation
- Hero transitions for food images
- Confetti on order success
- Smooth page transitions
- Button animations

## 📝 Notes

- This is a **UI prototype** - no backend integration
- All data is mock/dummy data
- Payment and delivery are UI-only
- Images are loaded from Unsplash

## 🐛 Known Issues

None! The app is simple and clean.

## 🔮 Future Enhancements

- [ ] Backend integration
- [ ] User authentication
- [ ] Real-time order tracking
- [ ] Payment gateway integration
- [ ] Push notifications
- [ ] Light/Dark mode toggle
- [ ] Search functionality
- [ ] Favorites feature
- [ ] Order history

## 📄 License

This project is for educational purposes.

## 👨‍💻 Author

Built with ❤️ using Flutter

---

**Happy Coding! 🚀**

