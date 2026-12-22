#import "MacBrainWindowController.h"
#import "MacDeviceTabViewController.h"
#import "MacChartsTabViewController.h"
#import "MacDiagnosticsTabViewController.h"
#import <zkbrain_parser/zkbrain_parser.h>

@interface MacBrainWindowController () <MacDeviceMetricsDelegate>
@property (nonatomic, strong) NSTabViewController *tabController;
@property (nonatomic, strong) MacDeviceTabViewController *deviceTab;
@property (nonatomic, strong) MacChartsTabViewController *chartsTab;
@property (nonatomic, strong) MacDiagnosticsTabViewController *diagTab;
@end

@implementation MacBrainWindowController

- (instancetype)init {
    NSRect frame = NSMakeRect(0, 0, 880, 620);
    NSWindow *window = [[NSWindow alloc] initWithContentRect:frame
                                                   styleMask:(NSWindowStyleMaskTitled |
                                                              NSWindowStyleMaskClosable |
                                                              NSWindowStyleMaskMiniaturizable |
                                                              NSWindowStyleMaskResizable)
                                                     backing:NSBackingStoreBuffered
                                                       defer:NO];
    window.title = @"ZKBrain macOS Objective-C Starter (v1.2.1)";
    window.minSize = NSMakeSize(760, 520);
    window.collectionBehavior = NSWindowCollectionBehaviorFullScreenPrimary;
    [window center];
    self = [super initWithWindow:window];
    if (self) {
        [self initSDKs];
        [self setupTabs];
    }
    return self;
}

- (void)initSDKs {
    [Zkbrain_parserZKBrainManager.shared doInitSdkConfig:[[Zkbrain_parserZKBrainConfig alloc] init]];
}

- (void)setupTabs {
    self.deviceTab = [[MacDeviceTabViewController alloc] init];
    self.deviceTab.metricsDelegate = self;

    self.chartsTab = [[MacChartsTabViewController alloc] init];
    self.diagTab = [[MacDiagnosticsTabViewController alloc] init];

    self.tabController = [[NSTabViewController alloc] init];
    self.tabController.tabStyle = NSTabViewControllerTabStyleToolbar;

    NSTabViewItem *t1 = [NSTabViewItem tabViewItemWithViewController:self.deviceTab];
    t1.label = @"设备与指标";

    NSTabViewItem *t2 = [NSTabViewItem tabViewItemWithViewController:self.chartsTab];
    t2.label = @"实时波形";

    NSTabViewItem *t3 = [NSTabViewItem tabViewItemWithViewController:self.diagTab];
    t3.label = @"诊断与日志";

    self.tabController.tabViewItems = @[t1, t2, t3];
    self.window.contentViewController = self.tabController;

    // 预加载波形与日志视图，确保在设备页连接时后台持续接收波形和日志
    (void)self.chartsTab.view;
    (void)self.diagTab.view;

    [self appendSdkLog:@"✅ macOS Objective-C 脚手架已就绪"];
}

#pragma mark - MacDeviceMetricsDelegate

- (void)didReceiveEeg:(Zkbrain_parserMultiBrainEeg *)eeg {
    [self.chartsTab updateWithEeg:eeg];
}

- (void)didReceiveRawSample:(NSInteger)rawValue {
    [self.chartsTab appendRawValue:rawValue];
}

- (void)appendSdkLog:(NSString *)message {
    [self.diagTab appendLog:message];
}

@end
