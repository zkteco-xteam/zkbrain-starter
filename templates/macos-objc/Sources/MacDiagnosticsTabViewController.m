#import "MacDiagnosticsTabViewController.h"
#import <zkbrain_parser/zkbrain_parser.h>

@interface MacDiagnosticsTabViewController ()
@property (nonatomic, strong) NSTextView *logTextView;
@end

@implementation MacDiagnosticsTabViewController

- (void)loadView {
    self.view = [[NSView alloc] initWithFrame:NSMakeRect(0, 0, 860, 560)];
    self.view.autoresizingMask = NSViewWidthSizable | NSViewHeightSizable;

    NSButton *selfCheckBtn = [NSButton buttonWithTitle:@"一键环境自检" target:self action:@selector(onRunSelfCheck:)];
    NSButton *exportBtn = [NSButton buttonWithTitle:@"导出诊断报告" target:self action:@selector(onExportReport:)];
    NSButton *rateBtn = [NSButton buttonWithTitle:@"下发采样率指令 (1Hz)" target:self action:@selector(onSendRateCmd:)];
    NSStackView *leftBtns = [NSStackView stackViewWithViews:@[selfCheckBtn, exportBtn, rateBtn]];
    leftBtns.translatesAutoresizingMaskIntoConstraints = NO;
    leftBtns.orientation = NSUserInterfaceLayoutOrientationHorizontal;
    leftBtns.spacing = 10;
    [self.view addSubview:leftBtns];

    NSButton *clearBtn = [NSButton buttonWithTitle:@"清空日志" target:self action:@selector(onClearLog:)];
    clearBtn.translatesAutoresizingMaskIntoConstraints = NO;
    [self.view addSubview:clearBtn];

    NSScrollView *scroll = [[NSScrollView alloc] initWithFrame:NSZeroRect];
    scroll.translatesAutoresizingMaskIntoConstraints = NO;
    scroll.hasVerticalScroller = YES;
    scroll.borderType = NSBezelBorder;

    self.logTextView = [[NSTextView alloc] initWithFrame:NSMakeRect(0, 0, 828, 486)];
    self.logTextView.editable = NO;
    self.logTextView.font = [NSFont monospacedSystemFontOfSize:12 weight:NSFontWeightRegular];
    self.logTextView.textColor = [NSColor labelColor];
    self.logTextView.backgroundColor = [NSColor textBackgroundColor];
    self.logTextView.drawsBackground = YES;
    self.logTextView.autoresizingMask = NSViewWidthSizable;
    self.logTextView.minSize = NSMakeSize(0, 0);
    self.logTextView.maxSize = NSMakeSize(FLT_MAX, FLT_MAX);
    self.logTextView.verticallyResizable = YES;
    self.logTextView.horizontallyResizable = NO;
    self.logTextView.textContainer.widthTracksTextView = YES;
    scroll.documentView = self.logTextView;
    [self.view addSubview:scroll];

    [NSLayoutConstraint activateConstraints:@[
        [leftBtns.topAnchor constraintEqualToAnchor:self.view.topAnchor constant:16],
        [leftBtns.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],

        [clearBtn.centerYAnchor constraintEqualToAnchor:leftBtns.centerYAnchor],
        [clearBtn.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],

        [scroll.topAnchor constraintEqualToAnchor:leftBtns.bottomAnchor constant:12],
        [scroll.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [scroll.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],
        [scroll.bottomAnchor constraintEqualToAnchor:self.view.bottomAnchor constant:-16]
    ]];
}

- (IBAction)onRunSelfCheck:(id)sender {
    Zkbrain_parserZKBrainSelfCheckReport *report = [Zkbrain_parserZKBrainManager.shared runSelfCheck];
    [self appendLog:[NSString stringWithFormat:@"🩺 自检结果: passed=%d, detail=%@", report.allPassed, report.description]];
}

- (IBAction)onExportReport:(id)sender {
    NSString *reportText = [Zkbrain_parserZKBrainManager.shared exportDiagnosticReport];
    [self appendLog:[NSString stringWithFormat:@"📋 诊断报告:\n%@", reportText]];
}

- (IBAction)onSendRateCmd:(id)sender {
    [Zkbrain_parserZKBrainManager.shared sendConfigCommandConfig:@{@"eeg_data_rate": @"1"}];
    [self appendLog:@"📤 已下发标准配置指令: eeg_data_rate=1"];
}

- (IBAction)onClearLog:(id)sender {
    self.logTextView.string = @"";
}

- (void)appendLog:(NSString *)message {
    NSDateFormatter *fmt = [[NSDateFormatter alloc] init];
    fmt.dateFormat = @"HH:mm:ss";
    NSString *line = [NSString stringWithFormat:@"[%@] %@\n", [fmt stringFromDate:[NSDate date]], message];
    NSDictionary *attrs = @{
        NSForegroundColorAttributeName: [NSColor labelColor],
        NSFontAttributeName: [NSFont monospacedSystemFontOfSize:12 weight:NSFontWeightRegular]
    };
    [self.logTextView.textStorage appendAttributedString:[[NSAttributedString alloc] initWithString:line attributes:attrs]];
    [self.logTextView scrollRangeToVisible:NSMakeRange(self.logTextView.string.length, 0)];
}

@end
