#import <Cocoa/Cocoa.h>
#import <zkbrain_parser/zkbrain_parser.h>

@interface MacChartsTabViewController : NSViewController
- (void)updateWithEeg:(Zkbrain_parserMultiBrainEeg *)eeg;
- (void)appendRawValue:(NSInteger)rawValue;
@end
