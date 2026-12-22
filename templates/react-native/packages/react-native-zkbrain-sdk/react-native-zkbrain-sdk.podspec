require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "react-native-zkbrain-sdk"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = "https://github.com/zkteco-xteam/zkbrain-starter"
  s.license      = { :type => "Commercial" }
  s.authors      = { "ZKTeco BCI" => "bci@zkteco.com" }
  s.platforms    = { :ios => "14.0" }
  s.source       = { :path => "." }

  s.source_files = "ios/**/*.{h,m,mm,swift}"
  s.swift_version = "5.7"
  s.frameworks   = "CoreBluetooth", "Foundation"

  # Auto-link local XCFramework if placed under ios/Frameworks/
  xcframework_path = File.join(__dir__, "ios", "Frameworks", "zkbrain_parser.xcframework")
  if File.exist?(xcframework_path)
    s.vendored_frameworks = "ios/Frameworks/zkbrain_parser.xcframework"
  end

  s.dependency "React-Core"
end
