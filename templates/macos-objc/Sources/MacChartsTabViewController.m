#import "MacChartsTabViewController.h"
#import "MacBrainChartViews.h"

@interface MacChartsTabViewController ()
@property (nonatomic, strong) MacRawWaveformView *waveformView;
@property (nonatomic, strong) MacBandsBarView *bandsView;
@end

@implementation MacChartsTabViewController

- (void)loadView {
    self.view = [[NSView alloc] initWithFrame:NSMakeRect(0, 0, 860, 560)];
    self.view.autoresizingMask = NSViewWidthSizable | NSViewHeightSizable;

    NSTextField *rawTitle = [NSTextField labelWithString:@"512Hz Raw 原始脑电波形 (实时滚动曲线)"];
    rawTitle.translatesAutoresizingMaskIntoConstraints = NO;
    rawTitle.font = [NSFont boldSystemFontOfSize:13];
    [self.view addSubview:rawTitle];

    self.waveformView = [[MacRawWaveformView alloc] initWithFrame:NSZeroRect];
    self.waveformView.translatesAutoresizingMaskIntoConstraints = NO;
    [self.view addSubview:self.waveformView];

    NSTextField *bandsTitle = [NSTextField labelWithString:@"8 频段脑电能量柱状图 (Delta ~ Mid-Gamma)"];
    bandsTitle.translatesAutoresizingMaskIntoConstraints = NO;
    bandsTitle.font = [NSFont boldSystemFontOfSize:13];
    [self.view addSubview:bandsTitle];

    self.bandsView = [[MacBandsBarView alloc] initWithFrame:NSZeroRect];
    self.bandsView.translatesAutoresizingMaskIntoConstraints = NO;
    [self.view addSubview:self.bandsView];

    [NSLayoutConstraint activateConstraints:@[
        [rawTitle.topAnchor constraintEqualToAnchor:self.view.topAnchor constant:16],
        [rawTitle.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [rawTitle.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],

        [self.waveformView.topAnchor constraintEqualToAnchor:rawTitle.bottomAnchor constant:8],
        [self.waveformView.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [self.waveformView.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],

        [bandsTitle.topAnchor constraintEqualToAnchor:self.waveformView.bottomAnchor constant:16],
        [bandsTitle.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [bandsTitle.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],

        [self.bandsView.topAnchor constraintEqualToAnchor:bandsTitle.bottomAnchor constant:8],
        [self.bandsView.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [self.bandsView.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],
        [self.bandsView.bottomAnchor constraintEqualToAnchor:self.view.bottomAnchor constant:-16],

        [self.waveformView.heightAnchor constraintEqualToAnchor:self.bandsView.heightAnchor]
    ]];
}

- (void)updateWithEeg:(Zkbrain_parserMultiBrainEeg *)eeg {
    Zkbrain_parserBrainWaves *w = eeg.brainWaves;
    [self.bandsView updateBandsWithDelta:w.delta
                                   theta:w.theta
                                lowAlpha:w.lowAlpha
                               highAlpha:w.highAlpha
                                 lowBeta:w.lowBeta
                                highBeta:w.highBeta
                                lowGamma:w.lowGamma
                                midGamma:w.middleGamma];
}

- (void)appendRawValue:(NSInteger)rawValue {
    [self.waveformView appendRawValue:(double)rawValue];
}

@end
