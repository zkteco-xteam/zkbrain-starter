#import <Cocoa/Cocoa.h>

@interface MacRawWaveformView : NSView
- (void)appendRawValue:(double)value;
@end

@interface MacBandsBarView : NSView
- (void)updateBandsWithDelta:(double)delta
                       theta:(double)theta
                    lowAlpha:(double)lowAlpha
                   highAlpha:(double)highAlpha
                     lowBeta:(double)lowBeta
                    highBeta:(double)highBeta
                    lowGamma:(double)lowGamma
                    midGamma:(double)midGamma;
@end
