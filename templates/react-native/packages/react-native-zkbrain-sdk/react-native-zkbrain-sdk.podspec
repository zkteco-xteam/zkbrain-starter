Pod::Spec.new do |s|
  s.name         = "react-native-zkbrain-sdk"
  s.version      = "1.2.0"
  s.summary      = "ZKBrain Official React Native SDK (iOS XCFramework Bridge)"
  s.homepage     = "https://github.com/zkteco-xteam/zkbrain-starter"
  s.license      = "Commercial"
  s.author       = "ZKTeco BCI Team"
  s.platforms    = { :ios => "14.0" }
  s.source       = { :path => "." }
  s.source_files = "ios/**/*.{h,m,mm,swift}"
  s.dependency "React-Core"
  s.frameworks   = "CoreBluetooth", "Foundation"
end
