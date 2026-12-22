#import "MacBrainChartViews.h"

@interface MacRawWaveformView ()
@property (nonatomic, strong) NSMutableArray<NSNumber *> *samples;
@end

@implementation MacRawWaveformView

- (instancetype)initWithFrame:(NSRect)frameRect {
    self = [super initWithFrame:frameRect];
    if (self) {
        _samples = [NSMutableArray arrayWithCapacity:256];
    }
    return self;
}

- (void)appendRawValue:(double)value {
    [self.samples addObject:@(value)];
    if (self.samples.count > 256) {
        [self.samples removeObjectAtIndex:0];
    }
    [self setNeedsDisplay:YES];
}

- (void)drawRect:(NSRect)dirtyRect {
    [[NSColor colorWithCalibratedWhite:0.97 alpha:1.0] setFill];
    NSRectFill(dirtyRect);

    [[NSColor colorWithCalibratedWhite:0.85 alpha:1.0] setStroke];
    NSFrameRect(self.bounds);

    if (self.samples.count < 2) return;

    NSBezierPath *path = [NSBezierPath bezierPath];
    path.lineWidth = 1.5;
    CGFloat w = self.bounds.size.width;
    CGFloat h = self.bounds.size.height;
    CGFloat midY = h * 0.5;
    CGFloat stepX = w / (CGFloat)(self.samples.count - 1);

    for (NSUInteger i = 0; i < self.samples.count; i++) {
        double v = self.samples[i].doubleValue;
        double clamped = MAX(-1024.0, MIN(1024.0, v));
        CGFloat x = (CGFloat)i * stepX;
        CGFloat y = midY + (CGFloat)(clamped / 1024.0) * (h * 0.42);
        if (i == 0) [path moveToPoint:NSMakePoint(x, y)];
        else [path lineToPoint:NSMakePoint(x, y)];
    }

    [[NSColor systemBlueColor] setStroke];
    [path stroke];
}

@end

@interface MacBandsBarView ()
@property (nonatomic, strong) NSArray<NSNumber *> *bands;
@end

@implementation MacBandsBarView

- (instancetype)initWithFrame:(NSRect)frameRect {
    self = [super initWithFrame:frameRect];
    if (self) {
        _bands = @[@0, @0, @0, @0, @0, @0, @0, @0];
    }
    return self;
}

- (void)updateBandsWithDelta:(double)delta
                       theta:(double)theta
                    lowAlpha:(double)lowAlpha
                   highAlpha:(double)highAlpha
                     lowBeta:(double)lowBeta
                    highBeta:(double)highBeta
                    lowGamma:(double)lowGamma
                    midGamma:(double)midGamma {
    self.bands = @[@(delta), @(theta), @(lowAlpha), @(highAlpha), @(lowBeta), @(highBeta), @(lowGamma), @(midGamma)];
    [self setNeedsDisplay:YES];
}

- (void)drawRect:(NSRect)dirtyRect {
    [[NSColor colorWithCalibratedWhite:0.97 alpha:1.0] setFill];
    NSRectFill(dirtyRect);

    [[NSColor colorWithCalibratedWhite:0.85 alpha:1.0] setStroke];
    NSFrameRect(self.bounds);

    NSArray<NSString *> *labels = @[@"Delta", @"Theta", @"L-α", @"H-α", @"L-β", @"H-β", @"L-γ", @"M-γ"];
    double maxVal = 1.0;
    for (NSNumber *n in self.bands) {
        if (n.doubleValue > maxVal) maxVal = n.doubleValue;
    }

    CGFloat w = self.bounds.size.width;
    CGFloat h = self.bounds.size.height;
    CGFloat slotW = w / 8.0;
    CGFloat barW = slotW * 0.55;

    for (NSUInteger i = 0; i < 8; i++) {
        double v = self.bands[i].doubleValue;
        CGFloat ratio = (CGFloat)MIN(1.0, MAX(0.02, v / maxVal));
        CGFloat barH = (h - 36.0) * ratio;
        CGFloat x = i * slotW + (slotW - barW) * 0.5;
        NSRect barRect = NSMakeRect(x, 24.0, barW, barH);
        [[NSColor systemTealColor] setFill];
        NSRectFill(barRect);

        NSDictionary *attrs = @{NSFontAttributeName: [NSFont systemFontOfSize:11], NSForegroundColorAttributeName: [NSColor darkGrayColor]};
        [labels[i] drawAtPoint:NSMakePoint(x, 6.0) withAttributes:attrs];
    }
}

@end
