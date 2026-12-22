#import <React/RCTBridgeModule.h>
#import <React/RCTEventEmitter.h>

@interface RCT_EXTERN_MODULE(ZKBrainRn, RCTEventEmitter)

RCT_EXTERN_METHOD(init:(BOOL)enableDebugLog
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(startScan:(double)timeoutMs continuous:(BOOL)continuous)
RCT_EXTERN_METHOD(stopScan)
RCT_EXTERN_METHOD(connect:(NSString *)address)
RCT_EXTERN_METHOD(connectBySn:(NSString *)sn)
RCT_EXTERN_METHOD(disconnect:(NSString * _Nullable)address)
RCT_EXTERN_METHOD(sendConfigCommand:(NSDictionary *)config)
RCT_EXTERN_METHOD(writeAscii:(NSString * _Nullable)address command:(NSString *)command)
RCT_EXTERN_METHOD(queryHardwareErrorStatus)
RCT_EXTERN_METHOD(startScanDfu:(double)timeoutMs targetSn:(NSString * _Nullable)targetSn)
RCT_EXTERN_METHOD(startOtaUpgrade:(NSString *)address filePath:(NSString *)filePath targetSn:(NSString * _Nullable)targetSn)
RCT_EXTERN_METHOD(abortOta)
RCT_EXTERN_METHOD(runSelfCheck:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(exportDiagnosticArchive:(NSString * _Nullable)outputPath
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(recordStart:(NSString *)condition
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(recordMarkTask:(NSString *)name code:(NSInteger)code)
RCT_EXTERN_METHOD(recordFinish:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end
