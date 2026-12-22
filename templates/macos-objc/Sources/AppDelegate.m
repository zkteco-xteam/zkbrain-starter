#import "AppDelegate.h"
#import "MacBrainWindowController.h"

@interface AppDelegate ()
@property (nonatomic, strong) MacBrainWindowController *windowController;
@end

@implementation AppDelegate

- (void)applicationDidFinishLaunching:(NSNotification *)notification {
    self.windowController = [[MacBrainWindowController alloc] init];
    [self.windowController showWindow:nil];
    [NSApp activateIgnoringOtherApps:YES];
}

- (BOOL)applicationShouldTerminateAfterLastWindowClosed:(NSApplication *)sender {
    return YES;
}

@end
