Pod::Spec.new do |s|
  s.name             = 'zkbrain_flutter_sdk'
  s.version          = '1.2.0'
  s.summary          = 'ZKBrain BCI SDK Flutter Plugin for iOS.'
  s.description      = 'Bridges ZKBrain iOS Framework (BLE, Parser, Cloud Recording, OTA, Diagnostics) to Flutter.'
  s.homepage         = 'https://github.com/zkteco-xteam/zkbrain-starter'
  s.license          = { :type => 'Commercial' }
  s.author           = { 'ZKTeco BCI' => 'bci@zkteco.com' }
  s.source           = { :path => '.' }
  s.source_files     = 'Classes/**/*'
  s.dependency 'Flutter'
  s.platform         = :ios, '14.0'
  s.swift_version    = '5.7'
  s.frameworks       = 'CoreBluetooth', 'Foundation'
  s.pod_target_xcconfig = { 'DEFINES_MODULE' => 'YES', 'EXCLUDED_ARCHS[sdk=iphonesimulator*]' => 'i386' }
end
