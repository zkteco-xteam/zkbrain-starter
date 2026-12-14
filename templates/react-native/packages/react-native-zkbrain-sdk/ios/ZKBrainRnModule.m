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

RCT_EXTERN_METHOD(cloudConfigClient:(NSString *)baseUrl
                  clientKey:(NSString *)clientKey
                  clientSecret:(NSString *)clientSecret)
RCT_EXTERN_METHOD(cloudConfigClientWithToken:(NSString *)baseUrl
                  token:(NSString *)token
                  signatureSecret:(NSString *)signatureSecret
                  expiresInSeconds:(double)expiresInSeconds)
RCT_EXTERN_METHOD(cloudSetExternalToken:(NSString *)token
                  signatureSecret:(NSString *)signatureSecret
                  expiresInSeconds:(double)expiresInSeconds
                  baseUrl:(NSString *)baseUrl)
RCT_EXTERN_METHOD(cloudHasBaseline:(NSString *)userId
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudStartBaseline:(NSString *)userId
                  sn:(NSString * _Nullable)sn
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudFinishBaselineAndUpload:(BOOL)pollUntilEnabled
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudFetchUserBaselines:(NSString *)userId
                  limit:(double)limit
                  offset:(double)offset
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudStart:(NSString *)userId
                  scene:(NSString *)scene
                  taskType:(NSString *)taskType
                  sn:(NSString * _Nullable)sn
                  sampleRate:(double)sampleRate
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudFinishAndUpload:(NSString *)language
                  pollResult:(BOOL)pollResult
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudCancel:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudMarkEvent:(NSString *)eventName
                  eventCode:(double)eventCode)
RCT_EXTERN_METHOD(cloudStartAnalysis:(NSString *)sessionId
                  language:(NSString *)language
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudFetchSessionHistory:(double)page
                  pageSize:(double)pageSize
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudFetchUserSessionHistory:(NSString *)userId
                  limit:(double)limit
                  offset:(double)offset
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudFetchSessionDetail:(NSString *)sessionId
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudFetchReportPresign:(NSString *)sessionId
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudPollReportPresign:(NSString *)sessionId
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudListPending:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudSyncAllPending:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudRetryPending:(NSString *)sessionId
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudDeletePending:(NSString *)sessionId
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudListPendingBaselines:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudSyncAllPendingBaselines:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudRegisterDevice:(NSString *)sn
                  name:(NSString * _Nullable)name
                  userId:(NSString *)userId
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(cloudFetchDeviceBySn:(NSString *)sn
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end
