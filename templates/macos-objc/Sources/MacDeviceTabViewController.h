#import <Cocoa/Cocoa.h>
#import <zkbrain_parser/zkbrain_parser.h>

@protocol MacDeviceMetricsDelegate <NSObject>
- (void)didReceiveEeg:(Zkbrain_parserMultiBrainEeg *)eeg;
- (void)didReceiveRawSample:(NSInteger)rawValue;
- (void)appendSdkLog:(NSString *)message;
@end

@interface MacDeviceTabViewController : NSViewController <NSTableViewDataSource, NSTableViewDelegate>
@property (nonatomic, weak) id<MacDeviceMetricsDelegate> metricsDelegate;
@end
