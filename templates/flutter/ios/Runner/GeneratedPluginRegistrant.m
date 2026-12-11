//
//  Generated file. Do not edit.
//

// clang-format off

#import "GeneratedPluginRegistrant.h"

#if __has_include(<permission_handler_apple/PermissionHandlerPlugin.h>)
#import <permission_handler_apple/PermissionHandlerPlugin.h>
#else
@import permission_handler_apple;
#endif

#if __has_include(<zkbrain_flutter_sdk/ZkbrainFlutterSdkPlugin.h>)
#import <zkbrain_flutter_sdk/ZkbrainFlutterSdkPlugin.h>
#else
@import zkbrain_flutter_sdk;
#endif

@implementation GeneratedPluginRegistrant

+ (void)registerWithRegistry:(NSObject<FlutterPluginRegistry>*)registry {
  [PermissionHandlerPlugin registerWithRegistrar:[registry registrarForPlugin:@"PermissionHandlerPlugin"]];
  [ZkbrainFlutterSdkPlugin registerWithRegistrar:[registry registrarForPlugin:@"ZkbrainFlutterSdkPlugin"]];
}

@end
