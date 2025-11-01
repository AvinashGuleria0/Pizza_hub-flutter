import 'package:flutter/material.dart';
import 'package:lottie/lottie.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../config/colors.dart';
import '../config/constants.dart';
import '../config/routes.dart';

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});

  Future<void> _onGetStarted(BuildContext context) async {
    // Mark welcome as seen
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('hasSeenWelcome', true);

    if (!context.mounted) return;

    // Navigate to home
    Navigator.of(context).pushReplacementNamed(AppRoutes.home);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(AppConstants.paddingLarge),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Spacer(),

              // Lottie Animation
              Animate(
                effects: const [
                  FadeEffect(duration: Duration(milliseconds: 600)),
                  ScaleEffect(
                    delay: Duration(milliseconds: 200),
                    duration: Duration(milliseconds: 400),
                  ),
                ],
                child: Lottie.asset(
                  'assets/lottie/splash_pizza.json',
                  width: 300,
                  height: 300,
                  fit: BoxFit.contain,
                ),
              ),

              const SizedBox(height: 40),

              // App Name
              Animate(
                effects: const [
                  FadeEffect(
                    delay: Duration(milliseconds: 400),
                    duration: Duration(milliseconds: 600),
                  ),
                  SlideEffect(begin: Offset(0, 0.3), end: Offset.zero),
                ],
                child: Text(
                  'E Food',
                  style: TextStyle(
                    fontSize: 36,
                    fontWeight: FontWeight.bold,
                    color: AppColors.textPrimary,
                    letterSpacing: 1.2,
                  ),
                ),
              ),

              const SizedBox(height: 16),

              // Tagline
              Animate(
                effects: const [
                  FadeEffect(
                    delay: Duration(milliseconds: 600),
                    duration: Duration(milliseconds: 600),
                  ),
                  SlideEffect(begin: Offset(0, 0.3), end: Offset.zero),
                ],
                child: Text(
                  'Your favorite pizza,\ndelivered fast & fresh',
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    fontSize: 18,
                    color: AppColors.textSecondary,
                    height: 1.5,
                  ),
                ),
              ),

              const Spacer(),

              // Get Started Button
              Animate(
                effects: const [
                  FadeEffect(
                    delay: Duration(milliseconds: 800),
                    duration: Duration(milliseconds: 600),
                  ),
                  SlideEffect(begin: Offset(0, 0.5), end: Offset.zero),
                ],
                child: SizedBox(
                  width: double.infinity,
                  height: 56,
                  child: ElevatedButton(
                    onPressed: () => _onGetStarted(context),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.primary,
                      foregroundColor: Colors.white,
                      elevation: 2,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(
                          AppConstants.radiusLarge,
                        ),
                      ),
                    ),
                    child: const Text(
                      'Get Started',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.w600,
                        letterSpacing: 0.5,
                      ),
                    ),
                  ),
                ),
              ),

              const SizedBox(height: 20),

              // Skip/Guest Option
              Animate(
                effects: const [
                  FadeEffect(
                    delay: Duration(milliseconds: 1000),
                    duration: Duration(milliseconds: 600),
                  ),
                ],
                child: TextButton(
                  onPressed: () => _onGetStarted(context),
                  child: Text(
                    'Continue as Guest',
                    style: TextStyle(
                      color: AppColors.textSecondary,
                      fontSize: 14,
                    ),
                  ),
                ),
              ),

              const SizedBox(height: 20),
            ],
          ),
        ),
      ),
    );
  }
}
