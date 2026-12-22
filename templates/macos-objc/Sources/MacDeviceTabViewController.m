#import "MacDeviceTabViewController.h"

@interface MacDeviceTabViewController ()
@property (nonatomic, strong) NSTextField *connStatusLabel;
@property (nonatomic, strong) NSTextField *metricsSummaryLabel;
@property (nonatomic, strong) NSTextField *bandsSummaryLabel;
@property (nonatomic, strong) NSTableView *deviceTableView;
@property (nonatomic, strong) NSArray<Zkbrain_parserZKBrainDevice *> *scannedList;
@property (nonatomic, strong) NSTimer *pollTimer;
@end

@implementation MacDeviceTabViewController

- (void)loadView {
    self.view = [[NSView alloc] initWithFrame:NSMakeRect(0, 0, 860, 560)];
    self.scannedList = @[];
    [self setupUI];
    [self startObservingSDK];
}

- (void)dealloc {
    [self.pollTimer invalidate];
    Zkbrain_parserZKBrainManager.shared.onBrainData = nil;
    Zkbrain_parserZKBrainManager.shared.onRawData = nil;
}

- (void)setupUI {
    self.view.autoresizingMask = NSViewWidthSizable | NSViewHeightSizable;

    self.connStatusLabel = [NSTextField labelWithString:@"连接状态: DISCONNECTED | 设备: 未连接"];
    self.connStatusLabel.translatesAutoresizingMaskIntoConstraints = NO;
    self.connStatusLabel.font = [NSFont boldSystemFontOfSize:14];
    self.connStatusLabel.lineBreakMode = NSLineBreakByTruncatingTail;
    [self.view addSubview:self.connStatusLabel];

    NSButton *scanBtn = [NSButton buttonWithTitle:@"开始扫描 (10s)" target:self action:@selector(onStartScan:)];
    NSButton *stopBtn = [NSButton buttonWithTitle:@"停止扫描" target:self action:@selector(onStopScan:)];
    NSButton *connectBtn = [NSButton buttonWithTitle:@"连接选中设备" target:self action:@selector(onConnectSelected:)];
    NSButton *discBtn = [NSButton buttonWithTitle:@"断开设备" target:self action:@selector(onDisconnect:)];
    NSButton *btSettingsBtn = [NSButton buttonWithTitle:@"系统蓝牙设置" target:self action:@selector(onOpenBtSettings:)];

    NSStackView *btnStack = [NSStackView stackViewWithViews:@[scanBtn, stopBtn, connectBtn, discBtn, btSettingsBtn]];
    btnStack.translatesAutoresizingMaskIntoConstraints = NO;
    btnStack.orientation = NSUserInterfaceLayoutOrientationHorizontal;
    btnStack.spacing = 10;
    btnStack.alignment = NSLayoutAttributeCenterY;
    [self.view addSubview:btnStack];

    NSScrollView *scroll = [[NSScrollView alloc] initWithFrame:NSZeroRect];
    scroll.translatesAutoresizingMaskIntoConstraints = NO;
    scroll.hasVerticalScroller = YES;
    scroll.borderType = NSBezelBorder;

    self.deviceTableView = [[NSTableView alloc] initWithFrame:NSZeroRect];
    self.deviceTableView.dataSource = self;
    self.deviceTableView.delegate = self;
    self.deviceTableView.doubleAction = @selector(onConnectSelected:);
    self.deviceTableView.target = self;
    self.deviceTableView.columnAutoresizingStyle = NSTableViewUniformColumnAutoresizingStyle;

    NSTableColumn *colName = [[NSTableColumn alloc] initWithIdentifier:@"name"];
    colName.title = @"设备名称";
    colName.width = 210;
    colName.resizingMask = NSTableColumnAutoresizingMask | NSTableColumnUserResizingMask;
    [self.deviceTableView addTableColumn:colName];

    NSTableColumn *colSn = [[NSTableColumn alloc] initWithIdentifier:@"sn"];
    colSn.title = @"SN";
    colSn.width = 210;
    colSn.resizingMask = NSTableColumnAutoresizingMask | NSTableColumnUserResizingMask;
    [self.deviceTableView addTableColumn:colSn];

    NSTableColumn *colAddr = [[NSTableColumn alloc] initWithIdentifier:@"addr"];
    colAddr.title = @"UUID / 地址";
    colAddr.width = 290;
    colAddr.resizingMask = NSTableColumnAutoresizingMask | NSTableColumnUserResizingMask;
    [self.deviceTableView addTableColumn:colAddr];

    NSTableColumn *colRssi = [[NSTableColumn alloc] initWithIdentifier:@"rssi"];
    colRssi.title = @"RSSI";
    colRssi.width = 90;
    colRssi.resizingMask = NSTableColumnAutoresizingMask | NSTableColumnUserResizingMask;
    [self.deviceTableView addTableColumn:colRssi];

    scroll.documentView = self.deviceTableView;
    [self.view addSubview:scroll];

    NSTextField *metricsTitle = [NSTextField labelWithString:@"12 项脑电核心指标看板 (A轨 1Hz + 8频段能量)"];
    metricsTitle.translatesAutoresizingMaskIntoConstraints = NO;
    metricsTitle.font = [NSFont boldSystemFontOfSize:13];
    [self.view addSubview:metricsTitle];

    self.metricsSummaryLabel = [NSTextField labelWithString:@"专注度: -- | 放松度: -- | 信号质量: 200 | 电量: --% | 心率: --"];
    self.metricsSummaryLabel.translatesAutoresizingMaskIntoConstraints = NO;
    self.metricsSummaryLabel.selectable = YES;
    [self.view addSubview:self.metricsSummaryLabel];

    self.bandsSummaryLabel = [NSTextField labelWithString:@"Delta: 0 | Theta: 0 | Lowα: 0 | Highα: 0 | Lowβ: 0 | Highβ: 0 | Lowγ: 0 | Midγ: 0"];
    self.bandsSummaryLabel.translatesAutoresizingMaskIntoConstraints = NO;
    self.bandsSummaryLabel.font = [NSFont monospacedSystemFontOfSize:11 weight:NSFontWeightRegular];
    self.bandsSummaryLabel.selectable = YES;
    [self.view addSubview:self.bandsSummaryLabel];

    [NSLayoutConstraint activateConstraints:@[
        [self.connStatusLabel.topAnchor constraintEqualToAnchor:self.view.topAnchor constant:16],
        [self.connStatusLabel.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [self.connStatusLabel.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],

        [btnStack.topAnchor constraintEqualToAnchor:self.connStatusLabel.bottomAnchor constant:12],
        [btnStack.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [btnStack.trailingAnchor constraintLessThanOrEqualToAnchor:self.view.trailingAnchor constant:-16],

        [scroll.topAnchor constraintEqualToAnchor:btnStack.bottomAnchor constant:12],
        [scroll.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [scroll.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],
        [scroll.bottomAnchor constraintEqualToAnchor:metricsTitle.topAnchor constant:-14],

        [metricsTitle.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [metricsTitle.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],
        [metricsTitle.bottomAnchor constraintEqualToAnchor:self.metricsSummaryLabel.topAnchor constant:-8],

        [self.metricsSummaryLabel.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [self.metricsSummaryLabel.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],
        [self.metricsSummaryLabel.bottomAnchor constraintEqualToAnchor:self.bandsSummaryLabel.topAnchor constant:-8],

        [self.bandsSummaryLabel.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [self.bandsSummaryLabel.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],
        [self.bandsSummaryLabel.bottomAnchor constraintEqualToAnchor:self.view.bottomAnchor constant:-16]
    ]];
}

- (void)startObservingSDK {
    __weak typeof(self) weakSelf = self;
    Zkbrain_parserZKBrainManager *mgr = Zkbrain_parserZKBrainManager.shared;

    mgr.onBrainData = ^(Zkbrain_parserMultiBrainEeg *eeg) {
        dispatch_async(dispatch_get_main_queue(), ^{
            __strong typeof(weakSelf) self = weakSelf;
            if (!self || !eeg) return;
            [self pushLatestEegToUIAndRecord:eeg];
        });
    };

    mgr.onRawData = ^(Zkbrain_parserInt *raw) {
        dispatch_async(dispatch_get_main_queue(), ^{
            __strong typeof(weakSelf) self = weakSelf;
            if (!self || !raw) return;
            [self.metricsDelegate didReceiveRawSample:raw.integerValue];
        });
    };

    self.pollTimer = [NSTimer scheduledTimerWithTimeInterval:0.5 repeats:YES block:^(NSTimer * _Nonnull timer) {
        __strong typeof(weakSelf) self = weakSelf;
        if (!self) return;

        Zkbrain_parserZKBrainManager *m = Zkbrain_parserZKBrainManager.shared;
        id state = m.connState.value;
        Zkbrain_parserZKBrainDevice *dev = m.connectedDevice.value;
        if (dev != nil) {
            self.connStatusLabel.stringValue = [NSString stringWithFormat:@"连接状态: %@ | 设备: %@ | SN: %@", state, dev.name, dev.sn];
        } else {
            self.connStatusLabel.stringValue = [NSString stringWithFormat:@"连接状态: %@ | 设备: 未连接", state];
        }

        NSArray<Zkbrain_parserZKBrainDevice *> *devices = m.scannedDevices.value ?: @[];
        if (devices.count != self.scannedList.count || self.scannedList.count > 0) {
            NSInteger prevRow = self.deviceTableView.selectedRow;
            NSString *prevAddr = (prevRow >= 0 && prevRow < (NSInteger)self.scannedList.count) ? self.scannedList[prevRow].address : nil;
            self.scannedList = devices;
            [self.deviceTableView reloadData];
            if (prevAddr != nil) {
                for (NSUInteger i = 0; i < devices.count; i++) {
                    if ([devices[i].address isEqualToString:prevAddr]) {
                        [self.deviceTableView selectRowIndexes:[NSIndexSet indexSetWithIndex:i] byExtendingSelection:NO];
                        break;
                    }
                }
            }
        }
    }];
}

- (void)pushLatestEegToUIAndRecord:(Zkbrain_parserMultiBrainEeg *)eeg {
    self.metricsSummaryLabel.stringValue = [NSString stringWithFormat:@"专注度: %d | 放松度: %d | 信号质量: %d | 电量: %d%% | 心率: %d",
                                            eeg.attentionLevel, eeg.meditationDepth, eeg.signal, eeg.batteryCapacity, eeg.heartRateBPM];
    Zkbrain_parserBrainWaves *w = eeg.brainWaves;
    self.bandsSummaryLabel.stringValue = [NSString stringWithFormat:@"Delta: %d | Theta: %d | Lowα: %d | Highα: %d | Lowβ: %d | Highβ: %d | Lowγ: %d | Midγ: %d",
                                          w.delta, w.theta, w.lowAlpha, w.highAlpha, w.lowBeta, w.highBeta, w.lowGamma, w.middleGamma];
    [self.metricsDelegate didReceiveEeg:eeg];
}

#pragma mark - Actions

- (IBAction)onStartScan:(id)sender {
    [Zkbrain_parserZKBrainManager.shared startScanTimeoutMillis:10000 isContinuous:YES];
    [self.metricsDelegate appendSdkLog:@"🔍 开始 macOS CoreBluetooth 扫描 (10s)..."];
}

- (IBAction)onStopScan:(id)sender {
    [Zkbrain_parserZKBrainManager.shared stopScan];
    [self.metricsDelegate appendSdkLog:@"⏹️ 已停止蓝牙扫描"];
}

- (IBAction)onConnectSelected:(id)sender {
    NSInteger row = self.deviceTableView.selectedRow;
    if (row < 0 || row >= (NSInteger)self.scannedList.count) {
        [self.metricsDelegate appendSdkLog:@"⚠️ 请先在列表中选择一台脑电设备"];
        return;
    }
    Zkbrain_parserZKBrainDevice *target = self.scannedList[row];
    [Zkbrain_parserZKBrainManager.shared stopScan];
    [Zkbrain_parserZKBrainManager.shared connectDevice:target];
    [self.metricsDelegate appendSdkLog:[NSString stringWithFormat:@"🔗 正在连接: %@ (%@)", target.name, target.address]];
}

- (IBAction)onDisconnect:(id)sender {
    [Zkbrain_parserZKBrainManager.shared disconnect];
    [self.metricsDelegate appendSdkLog:@"🔌 已主动断开脑机连接"];
}

- (IBAction)onOpenBtSettings:(id)sender {
    [Zkbrain_parserZKBrainManager.shared openBluetoothSettings];
}

#pragma mark - NSTableViewDataSource & Delegate

- (NSInteger)numberOfRowsInTableView:(NSTableView *)tableView {
    return (NSInteger)self.scannedList.count;
}

- (id)tableView:(NSTableView *)tableView objectValueForTableColumn:(NSTableColumn *)tableColumn row:(NSInteger)row {
    Zkbrain_parserZKBrainDevice *d = self.scannedList[row];
    if ([tableColumn.identifier isEqualToString:@"name"]) return d.name ?: @"Unknown";
    if ([tableColumn.identifier isEqualToString:@"sn"]) return d.sn.length > 0 ? d.sn : @"--";
    if ([tableColumn.identifier isEqualToString:@"addr"]) return d.address ?: @"--";
    if ([tableColumn.identifier isEqualToString:@"rssi"]) return [NSString stringWithFormat:@"%d dBm", d.rssi];
    return @"";
}

@end
