import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'services/zkbrain_ble_service.dart';
import 'screens/dashboard_screen.dart';
import 'utils/app_i18n.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => ZKBrainBleService()),
      ],
      child: const ZKBrainFlutterApp(),
    ),
  );
}

class ZKBrainFlutterApp extends StatelessWidget {
  const ZKBrainFlutterApp({super.key});

  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder<bool>(
      valueListenable: AppI18n.isZh,
      builder: (_, __, ___) {
        return MaterialApp(
          title: AppI18n.t('ZKBrain 脑电控制台', 'ZKBrain BCI Console'),
          debugShowCheckedModeBanner: false,
          theme: ThemeData(
            useMaterial3: true,
            brightness: Brightness.light,
            colorScheme: ColorScheme.fromSeed(
              seedColor: const Color(0xFF007AFF),
              brightness: Brightness.light,
            ),
            scaffoldBackgroundColor: const Color(0xFFF4F6F9),
            cardTheme: CardThemeData(
              color: Colors.white,
              elevation: 0,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
                side: const BorderSide(color: Color(0xFFE5E7EB)),
              ),
              margin: EdgeInsets.zero,
            ),
            appBarTheme: const AppBarTheme(
              backgroundColor: Colors.white,
              foregroundColor: Color(0xFF111827),
              elevation: 0,
              scrolledUnderElevation: 0.5,
              surfaceTintColor: Colors.white,
            ),
          ),
          home: const DashboardScreen(),
        );
      },
    );
  }
}
