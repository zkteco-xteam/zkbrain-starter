#import <Foundation/NSArray.h>
#import <Foundation/NSDictionary.h>
#import <Foundation/NSError.h>
#import <Foundation/NSObject.h>
#import <Foundation/NSSet.h>
#import <Foundation/NSString.h>
#import <Foundation/NSValue.h>

@class Zkbrain_parser__SkieTypeExportsKt, Zkbrain_parser__SkieSuspendWrappersKt, Zkbrain_parserZKScannedDevice, Zkbrain_parserZKLocalTime, Zkbrain_parserZKDeviceType, Zkbrain_parserZKBrainSnGenerator, Zkbrain_parserZKBrainSerialParserCompanion, Zkbrain_parserZKBrainSerialParser, Zkbrain_parserZKBrainSerialEventStatus, Zkbrain_parserZKBrainSerialEventRawHexLine, Zkbrain_parserZKBrainSerialEventError, Zkbrain_parserZKBrainSerialEventDeviceDiscovered, Zkbrain_parserZKBrainSerialEventDeviceDisconnected, Zkbrain_parserZKBrainSerialEventDeviceConnected, Zkbrain_parserZKBrainSerialEvent, Zkbrain_parserZKBrainSelfCheckReport, Zkbrain_parserZKBrainScanState, Zkbrain_parserZKBrainRecordUploader, Zkbrain_parserZKBrainRecordPacker, Zkbrain_parserZKBrainRecordManagerCompanion, Zkbrain_parserZKBrainRecordManager, Zkbrain_parserZKBrainParser, Zkbrain_parserZKBrainMultiSerialManagerCompanion, Zkbrain_parserZKBrainMultiSerialManager, Zkbrain_parserZKBrainMiniZipCompanion, Zkbrain_parserZKBrainMiniZip, Zkbrain_parserZKBrainManufacturerCompanion, Zkbrain_parserZKBrainManufacturer, Zkbrain_parserZKBrainManager, Zkbrain_parserZKBrainLogger, Zkbrain_parserZKBrainLicense, Zkbrain_parserZKBrainInterfacesKt, Zkbrain_parserZKBrainHardwareErrorType, Zkbrain_parserZKBrainHardwareErrorEvent, Zkbrain_parserZKBrainFileLogWriterCompanion, Zkbrain_parserZKBrainFileLogWriter, Zkbrain_parserZKBrainEventTracker, Zkbrain_parserZKBrainDisconnectReason, Zkbrain_parserZKBrainDisconnectEvent, Zkbrain_parserZKBrainDiagnostics, Zkbrain_parserZKBrainDevice, Zkbrain_parserZKBrainDataPipeline, Zkbrain_parserZKBrainCrc32, Zkbrain_parserZKBrainConnectionState, Zkbrain_parserZKBrainConfig, Zkbrain_parserZKBrainCloudRecordManagerCompanion, Zkbrain_parserZKBrainCloudRecordManager, Zkbrain_parserZKBrainBaselineStitcher, Zkbrain_parserZKBrainAdvPayload, Zkbrain_parserZKBrainAdvParser, Zkbrain_parserZKBrainAdvFlagCompanion, Zkbrain_parserZKBrainAdvFlag, Zkbrain_parserZKBleCentral, Zkbrain_parserXmwProtocol, Zkbrain_parserWatchWorkModeConfirmation, Zkbrain_parserWatchWearStatus, Zkbrain_parserWatchUserProfileCompanion, Zkbrain_parserWatchUserProfile, Zkbrain_parserWatchUnknownData, Zkbrain_parserWatchTemperatureData, Zkbrain_parserWatchSystemStatus, Zkbrain_parserWatchStepTotalData, Zkbrain_parserWatchStepData, Zkbrain_parserWatchSportsUnreadStatus, Zkbrain_parserWatchSpO2Data, Zkbrain_parserWatchSleepNode, Zkbrain_parserWatchSleepData, Zkbrain_parserWatchRunningData, Zkbrain_parserWatchRriData, Zkbrain_parserWatchRespiratoryRateData, Zkbrain_parserWatchPacketParser, Zkbrain_parserWatchPacketBuilder, Zkbrain_parserWatchOtaPacketBuilder, Zkbrain_parserWatchOtaManager, Zkbrain_parserWatchNewSleepNode, Zkbrain_parserWatchNewSleepData, Zkbrain_parserWatchMeasureType, Zkbrain_parserWatchManager, Zkbrain_parserWatchJieliOtaManager, Zkbrain_parserWatchHrvData, Zkbrain_parserWatchHistorySyncStatus, Zkbrain_parserWatchHeartRateData, Zkbrain_parserWatchGpsPoint, Zkbrain_parserWatchGattProfile, Zkbrain_parserWatchFirmwareVersion, Zkbrain_parserWatchFatigueData, Zkbrain_parserWatchEcgData, Zkbrain_parserWatchDisconnectReason, Zkbrain_parserWatchDisconnectEvent, Zkbrain_parserWatchDeviceInfo, Zkbrain_parserWatchDataLogger, Zkbrain_parserWatchData, Zkbrain_parserWatchConnectionState, Zkbrain_parserWatchConfig, Zkbrain_parserWatchBloodPressureData, Zkbrain_parserUserBaselineResponseDataCompanion, Zkbrain_parserUserBaselineResponseData, Zkbrain_parserUpdateProfileRequestCompanion, Zkbrain_parserUpdateProfileRequest, Zkbrain_parserUShort, Zkbrain_parserULong, Zkbrain_parserUInt, Zkbrain_parserUByte, Zkbrain_parserTransportType, Zkbrain_parserTokenResponseDataCompanion, Zkbrain_parserTokenResponseData, Zkbrain_parserTaskOptions, Zkbrain_parserStartSessionResponseDataCompanion, Zkbrain_parserStartSessionResponseData, Zkbrain_parserSkie_SuspendResultSuccess, Zkbrain_parserSkie_SuspendResultError, Zkbrain_parserSkie_SuspendResultCanceled, Zkbrain_parserSkie_SuspendResult, Zkbrain_parserSkie_SuspendHandler, Zkbrain_parserSkie_CancellationHandler, Zkbrain_parserSkieKotlinStateFlow<T>, Zkbrain_parserSkieKotlinSharedFlow<T>, Zkbrain_parserSkieKotlinOptionalStateFlow<T>, Zkbrain_parserSkieKotlinOptionalSharedFlow<T>, Zkbrain_parserSkieKotlinOptionalMutableStateFlow<T>, Zkbrain_parserSkieKotlinOptionalMutableSharedFlow<T>, Zkbrain_parserSkieKotlinOptionalFlow<T>, Zkbrain_parserSkieKotlinMutableStateFlow<T>, Zkbrain_parserSkieKotlinMutableSharedFlow<T>, Zkbrain_parserSkieKotlinFlow<T>, Zkbrain_parserSkieColdFlowIterator<E>, Zkbrain_parserShort, Zkbrain_parserSessionDetailResponseDataCompanion, Zkbrain_parserSessionDetailResponseData, Zkbrain_parserSerialRawSample, Zkbrain_parserSerialBatchPacket, Zkbrain_parserScentWorkTimeSegments, Zkbrain_parserScentWorkStatus, Zkbrain_parserScentWorkFrequencies, Zkbrain_parserScentWifiState, Zkbrain_parserScentUnknownData, Zkbrain_parserScentTimeSegment, Zkbrain_parserScentStatistics, Zkbrain_parserScentPowerState, Zkbrain_parserScentPacketParser, Zkbrain_parserScentPacketBuilder, Zkbrain_parserScentManager, Zkbrain_parserScentMacAddress, Zkbrain_parserScentHostTime, Zkbrain_parserScentFrequencySegment, Zkbrain_parserScentFanLightStatus, Zkbrain_parserScentEssentialOilVolume, Zkbrain_parserScentDisconnectReason, Zkbrain_parserScentDisconnectEvent, Zkbrain_parserScentDeviceInfo, Zkbrain_parserScentDeviceError, Zkbrain_parserScentData, Zkbrain_parserScentConnectionState, Zkbrain_parserScentConfig, Zkbrain_parserScentBluetoothInfo, Zkbrain_parserScentAllStatus, Zkbrain_parserScentActivePump, Zkbrain_parserScentAck, Zkbrain_parserReportPresignResponseDataCompanion, Zkbrain_parserReportPresignResponseData, Zkbrain_parserReportOptions, Zkbrain_parserRecordStitchEngine, Zkbrain_parserRecordSignatureJsonCompanion, Zkbrain_parserRecordSignatureJson, Zkbrain_parserRecordResultCompanion, Zkbrain_parserRecordResult, Zkbrain_parserRecordQualityValidationResultCompanion, Zkbrain_parserRecordQualityValidationResult, Zkbrain_parserRecordQualityTracker, Zkbrain_parserRecordQualityException, Zkbrain_parserRecordQualityConfigCompanion, Zkbrain_parserRecordQualityConfig, Zkbrain_parserRecordContextParamsCompanion, Zkbrain_parserRecordContextParams, Zkbrain_parserRawBrainscapeResponseCompanion, Zkbrain_parserRawBrainscapeResponse, Zkbrain_parserQuaternion, Zkbrain_parserPresignedInfoDataCompanion, Zkbrain_parserPresignedInfoData, Zkbrain_parserPlatform_iosKt, Zkbrain_parserPendingCloudSessionCompanion, Zkbrain_parserPendingCloudSession, Zkbrain_parserPendingCloudBaselineCompanion, Zkbrain_parserPendingCloudBaseline, Zkbrain_parserPaginatedSessionResponseDataCompanion, Zkbrain_parserPaginatedSessionResponseData, Zkbrain_parserPaginatedDeviceResponseDataCompanion, Zkbrain_parserPaginatedDeviceResponseData, Zkbrain_parserOtaState, Zkbrain_parserOtaProgress, Zkbrain_parserOkioTimeoutCompanion, Zkbrain_parserOkioTimeout, Zkbrain_parserOkioPathCompanion, Zkbrain_parserOkioPath, Zkbrain_parserOkioLockCompanion, Zkbrain_parserOkioLock, Zkbrain_parserOkioIOException, Zkbrain_parserOkioFileSystemCompanion, Zkbrain_parserOkioFileSystem, Zkbrain_parserOkioFileMetadata, Zkbrain_parserOkioFileHandle, Zkbrain_parserOkioByteStringCompanion, Zkbrain_parserOkioByteString, Zkbrain_parserOkioBufferUnsafeCursor, Zkbrain_parserOkioBuffer, Zkbrain_parserNumber, Zkbrain_parserNSDataExtKt, Zkbrain_parserMutableSet<ObjectType>, Zkbrain_parserMutableDictionary<KeyType, ObjectType>, Zkbrain_parserMultiLeadRawFrame, Zkbrain_parserMultiLeadBatchMatrix, Zkbrain_parserMultiBrainEeg, Zkbrain_parserMobileUserAccountCompanion, Zkbrain_parserMobileUserAccount, Zkbrain_parserMobileRegisterResponseCompanion, Zkbrain_parserMobileRegisterResponse, Zkbrain_parserMobileRegisterRequestCompanion, Zkbrain_parserMobileRegisterRequest, Zkbrain_parserMobileLoginResponseCompanion, Zkbrain_parserMobileLoginResponse, Zkbrain_parserMobileLoginRequestCompanion, Zkbrain_parserMobileLoginRequest, Zkbrain_parserMobileInitSessionRequestCompanion, Zkbrain_parserMobileInitSessionRequest, Zkbrain_parserMetaJsonSdkInfoCompanion, Zkbrain_parserMetaJsonSdkInfo, Zkbrain_parserMetaJsonDeviceInfoCompanion, Zkbrain_parserMetaJsonDeviceInfo, Zkbrain_parserMetaJsonCompanion, Zkbrain_parserMetaJson, Zkbrain_parserLong, Zkbrain_parserLocalBaselineStitchResult, Zkbrain_parserKotlinx_serialization_jsonJsonPrimitiveCompanion, Zkbrain_parserKotlinx_serialization_jsonJsonPrimitive, Zkbrain_parserKotlinx_serialization_jsonJsonNull, Zkbrain_parserKotlinx_serialization_jsonJsonElementCompanion, Zkbrain_parserKotlinx_serialization_jsonJsonElement, Zkbrain_parserKotlinx_serialization_jsonJsonDefault, Zkbrain_parserKotlinx_serialization_jsonJsonConfiguration, Zkbrain_parserKotlinx_serialization_jsonJson, Zkbrain_parserKotlinx_serialization_jsonClassDiscriminatorMode, Zkbrain_parserKotlinx_serialization_coreStructureKindOBJECT, Zkbrain_parserKotlinx_serialization_coreStructureKindMAP, Zkbrain_parserKotlinx_serialization_coreStructureKindLIST, Zkbrain_parserKotlinx_serialization_coreStructureKindCLASS, Zkbrain_parserKotlinx_serialization_coreStructureKind, Zkbrain_parserKotlinx_serialization_coreSerializersModule, Zkbrain_parserKotlinx_serialization_coreSerialKindENUM, Zkbrain_parserKotlinx_serialization_coreSerialKindCONTEXTUAL, Zkbrain_parserKotlinx_serialization_coreSerialKind, Zkbrain_parserKotlinx_serialization_corePrimitiveKindSTRING, Zkbrain_parserKotlinx_serialization_corePrimitiveKindSHORT, Zkbrain_parserKotlinx_serialization_corePrimitiveKindLONG, Zkbrain_parserKotlinx_serialization_corePrimitiveKindINT, Zkbrain_parserKotlinx_serialization_corePrimitiveKindFLOAT, Zkbrain_parserKotlinx_serialization_corePrimitiveKindDOUBLE, Zkbrain_parserKotlinx_serialization_corePrimitiveKindCHAR, Zkbrain_parserKotlinx_serialization_corePrimitiveKindBYTE, Zkbrain_parserKotlinx_serialization_corePrimitiveKindBOOLEAN, Zkbrain_parserKotlinx_serialization_corePrimitiveKind, Zkbrain_parserKotlinx_serialization_corePolymorphicKindSEALED, Zkbrain_parserKotlinx_serialization_corePolymorphicKindOPEN, Zkbrain_parserKotlinx_serialization_corePolymorphicKind, Zkbrain_parserKotlinThrowable, Zkbrain_parserKotlinStringBuilder, Zkbrain_parserKotlinShortIterator, Zkbrain_parserKotlinShortArray, Zkbrain_parserKotlinRuntimeException, Zkbrain_parserKotlinPair<A, B>, Zkbrain_parserKotlinNothing, Zkbrain_parserKotlinLongRangeCompanion, Zkbrain_parserKotlinLongRange, Zkbrain_parserKotlinLongProgressionCompanion, Zkbrain_parserKotlinLongProgression, Zkbrain_parserKotlinLongIterator, Zkbrain_parserKotlinIntRangeCompanion, Zkbrain_parserKotlinIntRange, Zkbrain_parserKotlinIntProgressionCompanion, Zkbrain_parserKotlinIntProgression, Zkbrain_parserKotlinIntIterator, Zkbrain_parserKotlinIntArray, Zkbrain_parserKotlinIllegalStateException, Zkbrain_parserKotlinException, Zkbrain_parserKotlinEnumCompanion, Zkbrain_parserKotlinEnum<E>, Zkbrain_parserKotlinCharIterator, Zkbrain_parserKotlinCharArray, Zkbrain_parserKotlinCancellationException, Zkbrain_parserKotlinByteIterator, Zkbrain_parserKotlinByteArray, Zkbrain_parserKotlinArray<T>, Zkbrain_parserKorlibs_stringCharsetCompanion, Zkbrain_parserKorlibs_stringCharset, Zkbrain_parserKorlibs_platformByteArrayBuilder, Zkbrain_parserKorlibs_io_vfsVfsStat, Zkbrain_parserKorlibs_io_vfsVfsProcessHandler, Zkbrain_parserKorlibs_io_vfsVfsOpenMode, Zkbrain_parserKorlibs_io_vfsVfsNamed, Zkbrain_parserKorlibs_io_vfsVfsFileProcessResult, Zkbrain_parserKorlibs_io_vfsVfsFileEventKind, Zkbrain_parserKorlibs_io_vfsVfsFileEvent, Zkbrain_parserKorlibs_io_vfsVfsFile, Zkbrain_parserKorlibs_io_vfsVfs, Zkbrain_parserKorlibs_io_vfsFinalVfsFile, Zkbrain_parserKorlibs_io_streamAsyncStreamBase, Zkbrain_parserKorlibs_io_streamAsyncStream, Zkbrain_parserKermit_coreSeverity, Zkbrain_parserKermit_coreLogWriter, Zkbrain_parserIosWatchScanner, Zkbrain_parserInt, Zkbrain_parserInitSessionResponseDataCompanion, Zkbrain_parserInitSessionResponseData, Zkbrain_parserInitSessionRequestCompanion, Zkbrain_parserInitSessionRequest, Zkbrain_parserGravity, Zkbrain_parserFloat, Zkbrain_parserFinishRecordOptionsCompanion, Zkbrain_parserFinishRecordOptions, Zkbrain_parserExperimentRepositoryCombinedState, Zkbrain_parserExperimentRepository, Zkbrain_parserEventRecordCompanion, Zkbrain_parserEventRecord, Zkbrain_parserEventOptions, Zkbrain_parserEnvelopeResult, Zkbrain_parserEegQualitySample, Zkbrain_parserDouble, Zkbrain_parserDiagnosticCheckItem, Zkbrain_parserDiagnosticBreadcrumb, Zkbrain_parserDfuBridgeRegistry, Zkbrain_parserDeviceSyncResponseDataCompanion, Zkbrain_parserDeviceSyncResponseData, Zkbrain_parserDeviceResponseDataCompanion, Zkbrain_parserDeviceResponseData, Zkbrain_parserDeviceRequestCompanion, Zkbrain_parserDeviceRequest, Zkbrain_parserDeviceClassifier, Zkbrain_parserDeviceCategory, Zkbrain_parserCreateBaselineRequestCompanion, Zkbrain_parserCreateBaselineRequest, Zkbrain_parserCommandBuilder, Zkbrain_parserCloudRecordStartParams, Zkbrain_parserCloudRecordExecutionResult, Zkbrain_parserCloudOperationStateSuccess, Zkbrain_parserCloudOperationStateLoading, Zkbrain_parserCloudOperationStateIdle, Zkbrain_parserCloudOperationStateError, Zkbrain_parserCloudOperationState, Zkbrain_parserCloudBaselineUploadResult, Zkbrain_parserClientTokenRequestCompanion, Zkbrain_parserClientTokenRequest, Zkbrain_parserChangePasswordRequestCompanion, Zkbrain_parserChangePasswordRequest, Zkbrain_parserByte, Zkbrain_parserBrainscapeResponseCompanion, Zkbrain_parserBrainscapeResponse<T>, Zkbrain_parserBrainscapeMobileConfig, Zkbrain_parserBrainscapeMobileApiClient, Zkbrain_parserBrainscapeErrorCodes, Zkbrain_parserBrainscapeEnterpriseApiClient, Zkbrain_parserBrainscapeClientConfigCompanion, Zkbrain_parserBrainscapeClientConfig, Zkbrain_parserBrainscapeApiException, Zkbrain_parserBrainscapeApiClient, Zkbrain_parserBrainWaves, Zkbrain_parserBoolean, Zkbrain_parserBatterySmoother, Zkbrain_parserBaselineStitchOutcome, Zkbrain_parserBaselineResponseDataCompanion, Zkbrain_parserBaselineResponseData, Zkbrain_parserBaselineRequestCompanion, Zkbrain_parserBaselineRequest, Zkbrain_parserBaselinePresignResponseDataCompanion, Zkbrain_parserBaselinePresignResponseData, Zkbrain_parserBaselinePresignRequestCompanion, Zkbrain_parserBaselinePresignRequest, Zkbrain_parserBaselineOptions, Zkbrain_parserBaselineBundleCompanion, Zkbrain_parserBaselineBundle, Zkbrain_parserBaselineAcceptedResponseDataCompanion, Zkbrain_parserBaselineAcceptedResponseData, Zkbrain_parserBase, Zkbrain_parserAccountOkResponseCompanion, Zkbrain_parserAccountOkResponse, Zkbrain_parserAbnormalFpsRecordCompanion, Zkbrain_parserAbnormalFpsRecord, Zkbrain_parserAESGCMCipher, NSString, NSSet<ObjectType>, NSObject, NSNumber, NSMutableSet<ObjectType>, NSMutableDictionary<KeyType, ObjectType>, NSMutableArray<ObjectType>, NSError, NSDictionary<KeyType, ObjectType>, NSData, NSArray<ObjectType>, CBPeripheral, CBCentralManager;

@protocol Zkbrain_parserZKBrainIosDfuBridge, Zkbrain_parserSkie_DispatcherDelegate, Zkbrain_parserOkioSource, Zkbrain_parserOkioSink, Zkbrain_parserOkioCloseable, Zkbrain_parserOkioBufferedSource, Zkbrain_parserOkioBufferedSink, Zkbrain_parserKotlinx_serialization_jsonJsonNamingStrategy, Zkbrain_parserKotlinx_serialization_coreStringFormat, Zkbrain_parserKotlinx_serialization_coreSerializersModuleCollector, Zkbrain_parserKotlinx_serialization_coreSerializationStrategy, Zkbrain_parserKotlinx_serialization_coreSerialFormat, Zkbrain_parserKotlinx_serialization_coreSerialDescriptor, Zkbrain_parserKotlinx_serialization_coreKSerializer, Zkbrain_parserKotlinx_serialization_coreEncoder, Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy, Zkbrain_parserKotlinx_serialization_coreDecoder, Zkbrain_parserKotlinx_serialization_coreCompositeEncoder, Zkbrain_parserKotlinx_serialization_coreCompositeDecoder, Zkbrain_parserKotlinx_coroutines_coreStateFlow, Zkbrain_parserKotlinx_coroutines_coreSharedFlow, Zkbrain_parserKotlinx_coroutines_coreRunnable, Zkbrain_parserKotlinx_coroutines_coreMutableStateFlow, Zkbrain_parserKotlinx_coroutines_coreMutableSharedFlow, Zkbrain_parserKotlinx_coroutines_coreFlowCollector, Zkbrain_parserKotlinx_coroutines_coreFlow, Zkbrain_parserKotlinx_coroutines_coreCoroutineScope, Zkbrain_parserKotlinSuspendFunction2, Zkbrain_parserKotlinSuspendFunction1, Zkbrain_parserKotlinSequence, Zkbrain_parserKotlinOpenEndRange, Zkbrain_parserKotlinKDeclarationContainer, Zkbrain_parserKotlinKClassifier, Zkbrain_parserKotlinKClass, Zkbrain_parserKotlinKAnnotatedElement, Zkbrain_parserKotlinIterator, Zkbrain_parserKotlinIterable, Zkbrain_parserKotlinFunction, Zkbrain_parserKotlinCoroutineContextKey, Zkbrain_parserKotlinCoroutineContextElement, Zkbrain_parserKotlinCoroutineContext, Zkbrain_parserKotlinComparable, Zkbrain_parserKotlinClosedRange, Zkbrain_parserKotlinCharSequence, Zkbrain_parserKotlinAutoCloseable, Zkbrain_parserKotlinAppendable, Zkbrain_parserKotlinAnnotation, Zkbrain_parserKorlibs_stringCharsetProvider, Zkbrain_parserKorlibs_platformAsyncCloseable, Zkbrain_parserKorlibs_io_vfsVfsFileKind, Zkbrain_parserKorlibs_io_vfsVfsAttribute, Zkbrain_parserKorlibs_io_vfsPath, Zkbrain_parserKorlibs_io_streamAsyncRAOutputStream, Zkbrain_parserKorlibs_io_streamAsyncRAInputStream, Zkbrain_parserKorlibs_io_streamAsyncPositionStream, Zkbrain_parserKorlibs_io_streamAsyncPositionLengthStream, Zkbrain_parserKorlibs_io_streamAsyncOutputStream, Zkbrain_parserKorlibs_io_streamAsyncLengthStream, Zkbrain_parserKorlibs_io_streamAsyncInputStreamWithLength, Zkbrain_parserKorlibs_io_streamAsyncInputStream, Zkbrain_parserKorlibs_io_streamAsyncInputOpenable, Zkbrain_parserKorlibs_io_streamAsyncGetPositionStream, Zkbrain_parserKorlibs_io_streamAsyncGetLengthStream, Zkbrain_parserKorlibs_io_streamAsyncBaseStream, Zkbrain_parserKorlibs_datastructure_coreExtra, Zkbrain_parserIScanner, Zkbrain_parserIParser, Zkbrain_parserBrainscapeTokenProvider, NSCopying;

// Due to an Obj-C/Swift interop limitation, SKIE cannot generate Swift types with a lambda type argument.
// Example of such type is: A<() -> Unit> where A<T> is a generic class.
// To avoid compilation errors SKIE replaces these type arguments with __SkieLambdaErrorType, resulting in A<__SkieLambdaErrorType>.
// Generated declarations that reference __SkieLambdaErrorType cannot be called in any way and the __SkieLambdaErrorType class cannot be used.
// The original declarations can still be used in the same way as other declarations hidden by SKIE (and with the same limitations as without SKIE).
@interface __SkieLambdaErrorType : NSObject
- (instancetype _Nonnull)init __attribute__((unavailable));
+ (instancetype _Nonnull)new __attribute__((unavailable));
@end

// Due to an Obj-C/Swift interop limitation, SKIE cannot generate Swift code that uses external Obj-C types for which SKIE doesn't know a fully qualified name.
// This problem occurs when custom Cinterop bindings are used because those do not contain the name of the Framework that provides implementation for those binding.
// The name can be configured manually using the SKIE Gradle configuration key 'ClassInterop.CInteropFrameworkName' in the same way as other SKIE features.
// To avoid compilation errors SKIE replaces types with unknown Framework name with __SkieUnknownCInteropFrameworkErrorType.
// Generated declarations that reference __SkieUnknownCInteropFrameworkErrorType cannot be called in any way and the __SkieUnknownCInteropFrameworkErrorType class cannot be used.
@interface __SkieUnknownCInteropFrameworkErrorType : NSObject
- (instancetype _Nonnull)init __attribute__((unavailable));
+ (instancetype _Nonnull)new __attribute__((unavailable));
@end

typedef id _Nonnull Skie__TypeDef__0__id __attribute__((__swift_private__));
typedef id _Nullable Skie__TypeDef__1__id__Nullable __attribute__((__swift_private__));
typedef id<Zkbrain_parserKorlibs_io_vfsVfsFileKind> _Nonnull Skie__TypeDef__2__id_Zkbrain_parserKorlibs_io_vfsVfsFileKind_ __attribute__((__swift_private__));
typedef id<Zkbrain_parserKorlibs_io_vfsVfsFileKind> _Nullable Skie__TypeDef__3__id_Zkbrain_parserKorlibs_io_vfsVfsFileKind___Nullable __attribute__((__swift_private__));

NS_ASSUME_NONNULL_BEGIN
#pragma clang diagnostic push
#pragma clang diagnostic ignored "-Wunknown-warning-option"
#pragma clang diagnostic ignored "-Wincompatible-property-type"
#pragma clang diagnostic ignored "-Wnullability"

#pragma push_macro("_Nullable_result")
#if !__has_feature(nullability_nullable_result)
#undef _Nullable_result
#define _Nullable_result _Nullable
#endif

__attribute__((swift_name("KotlinBase")))
@interface Zkbrain_parserBase : NSObject
- (instancetype)init __attribute__((unavailable));
+ (instancetype)new __attribute__((unavailable));
+ (void)initialize __attribute__((objc_requires_super));
@end

@interface Zkbrain_parserBase (Zkbrain_parserBaseCopying) <NSCopying>
@end

__attribute__((swift_name("KotlinMutableSet")))
@interface Zkbrain_parserMutableSet<ObjectType> : NSMutableSet<ObjectType>
@end

__attribute__((swift_name("KotlinMutableDictionary")))
@interface Zkbrain_parserMutableDictionary<KeyType, ObjectType> : NSMutableDictionary<KeyType, ObjectType>
@end

@interface NSError (NSErrorZkbrain_parserKotlinException)
@property (readonly) id _Nullable kotlinException;
@end

__attribute__((swift_name("KotlinNumber")))
@interface Zkbrain_parserNumber : NSNumber
- (instancetype)initWithChar:(char)value __attribute__((unavailable));
- (instancetype)initWithUnsignedChar:(unsigned char)value __attribute__((unavailable));
- (instancetype)initWithShort:(short)value __attribute__((unavailable));
- (instancetype)initWithUnsignedShort:(unsigned short)value __attribute__((unavailable));
- (instancetype)initWithInt:(int)value __attribute__((unavailable));
- (instancetype)initWithUnsignedInt:(unsigned int)value __attribute__((unavailable));
- (instancetype)initWithLong:(long)value __attribute__((unavailable));
- (instancetype)initWithUnsignedLong:(unsigned long)value __attribute__((unavailable));
- (instancetype)initWithLongLong:(long long)value __attribute__((unavailable));
- (instancetype)initWithUnsignedLongLong:(unsigned long long)value __attribute__((unavailable));
- (instancetype)initWithFloat:(float)value __attribute__((unavailable));
- (instancetype)initWithDouble:(double)value __attribute__((unavailable));
- (instancetype)initWithBool:(BOOL)value __attribute__((unavailable));
- (instancetype)initWithInteger:(NSInteger)value __attribute__((unavailable));
- (instancetype)initWithUnsignedInteger:(NSUInteger)value __attribute__((unavailable));
+ (instancetype)numberWithChar:(char)value __attribute__((unavailable));
+ (instancetype)numberWithUnsignedChar:(unsigned char)value __attribute__((unavailable));
+ (instancetype)numberWithShort:(short)value __attribute__((unavailable));
+ (instancetype)numberWithUnsignedShort:(unsigned short)value __attribute__((unavailable));
+ (instancetype)numberWithInt:(int)value __attribute__((unavailable));
+ (instancetype)numberWithUnsignedInt:(unsigned int)value __attribute__((unavailable));
+ (instancetype)numberWithLong:(long)value __attribute__((unavailable));
+ (instancetype)numberWithUnsignedLong:(unsigned long)value __attribute__((unavailable));
+ (instancetype)numberWithLongLong:(long long)value __attribute__((unavailable));
+ (instancetype)numberWithUnsignedLongLong:(unsigned long long)value __attribute__((unavailable));
+ (instancetype)numberWithFloat:(float)value __attribute__((unavailable));
+ (instancetype)numberWithDouble:(double)value __attribute__((unavailable));
+ (instancetype)numberWithBool:(BOOL)value __attribute__((unavailable));
+ (instancetype)numberWithInteger:(NSInteger)value __attribute__((unavailable));
+ (instancetype)numberWithUnsignedInteger:(NSUInteger)value __attribute__((unavailable));
@end

__attribute__((swift_name("KotlinByte")))
@interface Zkbrain_parserByte : Zkbrain_parserNumber
- (instancetype)initWithChar:(char)value;
+ (instancetype)numberWithChar:(char)value;
@end

__attribute__((swift_name("KotlinUByte")))
@interface Zkbrain_parserUByte : Zkbrain_parserNumber
- (instancetype)initWithUnsignedChar:(unsigned char)value;
+ (instancetype)numberWithUnsignedChar:(unsigned char)value;
@end

__attribute__((swift_name("KotlinShort")))
@interface Zkbrain_parserShort : Zkbrain_parserNumber
- (instancetype)initWithShort:(short)value;
+ (instancetype)numberWithShort:(short)value;
@end

__attribute__((swift_name("KotlinUShort")))
@interface Zkbrain_parserUShort : Zkbrain_parserNumber
- (instancetype)initWithUnsignedShort:(unsigned short)value;
+ (instancetype)numberWithUnsignedShort:(unsigned short)value;
@end

__attribute__((swift_name("KotlinInt")))
@interface Zkbrain_parserInt : Zkbrain_parserNumber
- (instancetype)initWithInt:(int)value;
+ (instancetype)numberWithInt:(int)value;
@end

__attribute__((swift_name("KotlinUInt")))
@interface Zkbrain_parserUInt : Zkbrain_parserNumber
- (instancetype)initWithUnsignedInt:(unsigned int)value;
+ (instancetype)numberWithUnsignedInt:(unsigned int)value;
@end

__attribute__((swift_name("KotlinLong")))
@interface Zkbrain_parserLong : Zkbrain_parserNumber
- (instancetype)initWithLongLong:(long long)value;
+ (instancetype)numberWithLongLong:(long long)value;
@end

__attribute__((swift_name("KotlinULong")))
@interface Zkbrain_parserULong : Zkbrain_parserNumber
- (instancetype)initWithUnsignedLongLong:(unsigned long long)value;
+ (instancetype)numberWithUnsignedLongLong:(unsigned long long)value;
@end

__attribute__((swift_name("KotlinFloat")))
@interface Zkbrain_parserFloat : Zkbrain_parserNumber
- (instancetype)initWithFloat:(float)value;
+ (instancetype)numberWithFloat:(float)value;
@end

__attribute__((swift_name("KotlinDouble")))
@interface Zkbrain_parserDouble : Zkbrain_parserNumber
- (instancetype)initWithDouble:(double)value;
+ (instancetype)numberWithDouble:(double)value;
@end

__attribute__((swift_name("KotlinBoolean")))
@interface Zkbrain_parserBoolean : Zkbrain_parserNumber
- (instancetype)initWithBool:(BOOL)value;
+ (instancetype)numberWithBool:(BOOL)value;
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieColdFlowIterator")))
@interface Zkbrain_parserSkieColdFlowIterator<E> : Zkbrain_parserBase
- (instancetype)initWithFlow:(id<Zkbrain_parserKotlinx_coroutines_coreFlow>)flow __attribute__((swift_name("init(flow:)"))) __attribute__((objc_designated_initializer));
- (void)cancel __attribute__((swift_name("cancel()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)hasNextWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("hasNext(completionHandler:)")));
- (E _Nullable)next __attribute__((swift_name("next()")));
@end

__attribute__((swift_name("Kotlinx_coroutines_coreFlow")))
@protocol Zkbrain_parserKotlinx_coroutines_coreFlow
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieKotlinFlow")))
@interface Zkbrain_parserSkieKotlinFlow<__covariant T> : Zkbrain_parserBase <Zkbrain_parserKotlinx_coroutines_coreFlow>
- (instancetype)initWithDelegate:(id<Zkbrain_parserKotlinx_coroutines_coreFlow>)delegate __attribute__((swift_name("init(_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));
@end


/**
 * @note annotations
 *   kotlin.SubclassOptInRequired(markerClass=[NormalClass(value=kotlinx/coroutines/ExperimentalForInheritanceCoroutinesApi)])
*/
__attribute__((swift_name("Kotlinx_coroutines_coreSharedFlow")))
@protocol Zkbrain_parserKotlinx_coroutines_coreSharedFlow <Zkbrain_parserKotlinx_coroutines_coreFlow>
@required
@property (readonly) NSArray<id> *replayCache __attribute__((swift_name("replayCache")));
@end

__attribute__((swift_name("Kotlinx_coroutines_coreFlowCollector")))
@protocol Zkbrain_parserKotlinx_coroutines_coreFlowCollector
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)emitValue:(id _Nullable)value completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("emit(value:completionHandler:)")));
@end


/**
 * @note annotations
 *   kotlin.SubclassOptInRequired(markerClass=[NormalClass(value=kotlinx/coroutines/ExperimentalForInheritanceCoroutinesApi)])
*/
__attribute__((swift_name("Kotlinx_coroutines_coreMutableSharedFlow")))
@protocol Zkbrain_parserKotlinx_coroutines_coreMutableSharedFlow <Zkbrain_parserKotlinx_coroutines_coreSharedFlow, Zkbrain_parserKotlinx_coroutines_coreFlowCollector>
@required

/**
 * @note annotations
 *   kotlinx.coroutines.ExperimentalCoroutinesApi
*/
- (void)resetReplayCache __attribute__((swift_name("resetReplayCache()")));
- (BOOL)tryEmitValue:(id _Nullable)value __attribute__((swift_name("tryEmit(value:)")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> subscriptionCount __attribute__((swift_name("subscriptionCount")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieKotlinMutableSharedFlow")))
@interface Zkbrain_parserSkieKotlinMutableSharedFlow<T> : Zkbrain_parserBase <Zkbrain_parserKotlinx_coroutines_coreMutableSharedFlow>
@property (readonly) NSArray<T> *replayCache __attribute__((swift_name("replayCache")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> subscriptionCount __attribute__((swift_name("subscriptionCount")));
- (instancetype)initWithDelegate:(id<Zkbrain_parserKotlinx_coroutines_coreMutableSharedFlow>)delegate __attribute__((swift_name("init(_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)emitValue:(T)value completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("emit(value:completionHandler:)")));

/**
 * @note annotations
 *   kotlinx.coroutines.ExperimentalCoroutinesApi
*/
- (void)resetReplayCache __attribute__((swift_name("resetReplayCache()")));
- (BOOL)tryEmitValue:(T)value __attribute__((swift_name("tryEmit(value:)")));
@end


/**
 * @note annotations
 *   kotlin.SubclassOptInRequired(markerClass=[NormalClass(value=kotlinx/coroutines/ExperimentalForInheritanceCoroutinesApi)])
*/
__attribute__((swift_name("Kotlinx_coroutines_coreStateFlow")))
@protocol Zkbrain_parserKotlinx_coroutines_coreStateFlow <Zkbrain_parserKotlinx_coroutines_coreSharedFlow>
@required
@property (readonly) id _Nullable value __attribute__((swift_name("value")));
@end


/**
 * @note annotations
 *   kotlin.SubclassOptInRequired(markerClass=[NormalClass(value=kotlinx/coroutines/ExperimentalForInheritanceCoroutinesApi)])
*/
__attribute__((swift_name("Kotlinx_coroutines_coreMutableStateFlow")))
@protocol Zkbrain_parserKotlinx_coroutines_coreMutableStateFlow <Zkbrain_parserKotlinx_coroutines_coreStateFlow, Zkbrain_parserKotlinx_coroutines_coreMutableSharedFlow>
@required
- (void)setValue:(id _Nullable)value __attribute__((swift_name("setValue(_:)")));
- (BOOL)compareAndSetExpect:(id _Nullable)expect update:(id _Nullable)update __attribute__((swift_name("compareAndSet(expect:update:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieKotlinMutableStateFlow")))
@interface Zkbrain_parserSkieKotlinMutableStateFlow<T> : Zkbrain_parserBase <Zkbrain_parserKotlinx_coroutines_coreMutableStateFlow>
@property (readonly) NSArray<T> *replayCache __attribute__((swift_name("replayCache")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> subscriptionCount __attribute__((swift_name("subscriptionCount")));
@property T value __attribute__((swift_name("value")));
- (instancetype)initWithDelegate:(id<Zkbrain_parserKotlinx_coroutines_coreMutableStateFlow>)delegate __attribute__((swift_name("init(_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));
- (BOOL)compareAndSetExpect:(T)expect update:(T)update __attribute__((swift_name("compareAndSet(expect:update:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)emitValue:(T)value completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("emit(value:completionHandler:)")));

/**
 * @note annotations
 *   kotlinx.coroutines.ExperimentalCoroutinesApi
*/
- (void)resetReplayCache __attribute__((swift_name("resetReplayCache()")));
- (BOOL)tryEmitValue:(T)value __attribute__((swift_name("tryEmit(value:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieKotlinOptionalFlow")))
@interface Zkbrain_parserSkieKotlinOptionalFlow<__covariant T> : Zkbrain_parserBase <Zkbrain_parserKotlinx_coroutines_coreFlow>
- (instancetype)initWithDelegate:(id<Zkbrain_parserKotlinx_coroutines_coreFlow>)delegate __attribute__((swift_name("init(_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieKotlinOptionalMutableSharedFlow")))
@interface Zkbrain_parserSkieKotlinOptionalMutableSharedFlow<T> : Zkbrain_parserBase <Zkbrain_parserKotlinx_coroutines_coreMutableSharedFlow>
@property (readonly) NSArray<id> *replayCache __attribute__((swift_name("replayCache")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> subscriptionCount __attribute__((swift_name("subscriptionCount")));
- (instancetype)initWithDelegate:(id<Zkbrain_parserKotlinx_coroutines_coreMutableSharedFlow>)delegate __attribute__((swift_name("init(_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)emitValue:(T _Nullable)value completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("emit(value:completionHandler:)")));

/**
 * @note annotations
 *   kotlinx.coroutines.ExperimentalCoroutinesApi
*/
- (void)resetReplayCache __attribute__((swift_name("resetReplayCache()")));
- (BOOL)tryEmitValue:(T _Nullable)value __attribute__((swift_name("tryEmit(value:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieKotlinOptionalMutableStateFlow")))
@interface Zkbrain_parserSkieKotlinOptionalMutableStateFlow<T> : Zkbrain_parserBase <Zkbrain_parserKotlinx_coroutines_coreMutableStateFlow>
@property (readonly) NSArray<id> *replayCache __attribute__((swift_name("replayCache")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> subscriptionCount __attribute__((swift_name("subscriptionCount")));
@property T _Nullable value __attribute__((swift_name("value")));
- (instancetype)initWithDelegate:(id<Zkbrain_parserKotlinx_coroutines_coreMutableStateFlow>)delegate __attribute__((swift_name("init(_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));
- (BOOL)compareAndSetExpect:(T _Nullable)expect update:(T _Nullable)update __attribute__((swift_name("compareAndSet(expect:update:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)emitValue:(T _Nullable)value completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("emit(value:completionHandler:)")));

/**
 * @note annotations
 *   kotlinx.coroutines.ExperimentalCoroutinesApi
*/
- (void)resetReplayCache __attribute__((swift_name("resetReplayCache()")));
- (BOOL)tryEmitValue:(T _Nullable)value __attribute__((swift_name("tryEmit(value:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieKotlinOptionalSharedFlow")))
@interface Zkbrain_parserSkieKotlinOptionalSharedFlow<__covariant T> : Zkbrain_parserBase <Zkbrain_parserKotlinx_coroutines_coreSharedFlow>
@property (readonly) NSArray<id> *replayCache __attribute__((swift_name("replayCache")));
- (instancetype)initWithDelegate:(id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow>)delegate __attribute__((swift_name("init(_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieKotlinOptionalStateFlow")))
@interface Zkbrain_parserSkieKotlinOptionalStateFlow<__covariant T> : Zkbrain_parserBase <Zkbrain_parserKotlinx_coroutines_coreStateFlow>
@property (readonly) NSArray<id> *replayCache __attribute__((swift_name("replayCache")));
@property (readonly) T _Nullable value __attribute__((swift_name("value")));
- (instancetype)initWithDelegate:(id<Zkbrain_parserKotlinx_coroutines_coreStateFlow>)delegate __attribute__((swift_name("init(_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieKotlinSharedFlow")))
@interface Zkbrain_parserSkieKotlinSharedFlow<__covariant T> : Zkbrain_parserBase <Zkbrain_parserKotlinx_coroutines_coreSharedFlow>
@property (readonly) NSArray<T> *replayCache __attribute__((swift_name("replayCache")));
- (instancetype)initWithDelegate:(id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow>)delegate __attribute__((swift_name("init(_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SkieKotlinStateFlow")))
@interface Zkbrain_parserSkieKotlinStateFlow<__covariant T> : Zkbrain_parserBase <Zkbrain_parserKotlinx_coroutines_coreStateFlow>
@property (readonly) NSArray<T> *replayCache __attribute__((swift_name("replayCache")));
@property (readonly) T value __attribute__((swift_name("value")));
- (instancetype)initWithDelegate:(id<Zkbrain_parserKotlinx_coroutines_coreStateFlow>)delegate __attribute__((swift_name("init(_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)collectCollector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("collect(collector:completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Skie_CancellationHandler")))
@interface Zkbrain_parserSkie_CancellationHandler : Zkbrain_parserBase
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (void)cancel __attribute__((swift_name("cancel()")));
@end

__attribute__((swift_name("Skie_DispatcherDelegate")))
@protocol Zkbrain_parserSkie_DispatcherDelegate
@required
- (void)dispatchBlock:(id<Zkbrain_parserKotlinx_coroutines_coreRunnable>)block __attribute__((swift_name("dispatch(block:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Skie_SuspendHandler")))
@interface Zkbrain_parserSkie_SuspendHandler : Zkbrain_parserBase
- (instancetype)initWithCancellationHandler:(Zkbrain_parserSkie_CancellationHandler *)cancellationHandler dispatcherDelegate:(id<Zkbrain_parserSkie_DispatcherDelegate>)dispatcherDelegate onResult:(void (^)(Zkbrain_parserSkie_SuspendResult *))onResult __attribute__((swift_name("init(cancellationHandler:dispatcherDelegate:onResult:)"))) __attribute__((objc_designated_initializer));
@end

__attribute__((swift_name("Skie_SuspendResult")))
@interface Zkbrain_parserSkie_SuspendResult : Zkbrain_parserBase
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Skie_SuspendResult.Canceled")))
@interface Zkbrain_parserSkie_SuspendResultCanceled : Zkbrain_parserSkie_SuspendResult
@property (class, readonly, getter=shared) Zkbrain_parserSkie_SuspendResultCanceled *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)canceled __attribute__((swift_name("init()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Skie_SuspendResult.Error")))
@interface Zkbrain_parserSkie_SuspendResultError : Zkbrain_parserSkie_SuspendResult
@property (readonly) NSError *error __attribute__((swift_name("error")));
- (instancetype)initWithError:(NSError *)error __attribute__((swift_name("init(error:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserSkie_SuspendResultError *)doCopyError:(NSError *)error __attribute__((swift_name("doCopy(error:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Skie_SuspendResult.Success")))
@interface Zkbrain_parserSkie_SuspendResultSuccess : Zkbrain_parserSkie_SuspendResult
@property (readonly) id _Nullable value __attribute__((swift_name("value")));
- (instancetype)initWithValue:(id _Nullable)value __attribute__((swift_name("init(value:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserSkie_SuspendResultSuccess *)doCopyValue:(id _Nullable)value __attribute__((swift_name("doCopy(value:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainLicense")))
@interface Zkbrain_parserZKBrainLicense : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainLicense *shared __attribute__((swift_name("shared")));
@property (readonly) int32_t CODE_ERR_APP_ID_MISMATCH __attribute__((swift_name("CODE_ERR_APP_ID_MISMATCH")));
@property (readonly) int32_t CODE_ERR_EXPIRED __attribute__((swift_name("CODE_ERR_EXPIRED")));
@property (readonly) int32_t CODE_ERR_JSON_PARSE __attribute__((swift_name("CODE_ERR_JSON_PARSE")));
@property (readonly) int32_t CODE_ERR_TIME_TAMPERED __attribute__((swift_name("CODE_ERR_TIME_TAMPERED")));
@property (readonly) int32_t CODE_NATIVE_ERR_MISSING __attribute__((swift_name("CODE_NATIVE_ERR_MISSING")));
@property (readonly) int32_t CODE_NATIVE_ERR_PAYLOAD __attribute__((swift_name("CODE_NATIVE_ERR_PAYLOAD")));
@property (readonly) int32_t CODE_NATIVE_ERR_SIGNATURE __attribute__((swift_name("CODE_NATIVE_ERR_SIGNATURE")));
@property (readonly) int32_t CODE_SUCCESS __attribute__((swift_name("CODE_SUCCESS")));
@property NSArray<NSString *> *authorizeDeviceId __attribute__((swift_name("authorizeDeviceId")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBrainLicense __attribute__((swift_name("init()")));
- (NSString * _Nullable)getPrivateKey __attribute__((swift_name("getPrivateKey()")));
- (int32_t)doInitLicenseJson:(NSString *)licenseJson __attribute__((swift_name("doInit(licenseJson:)")));
- (BOOL)isAuthorized __attribute__((swift_name("isAuthorized()")));
- (BOOL)isFeatureSupportedFeatureName:(NSString *)featureName __attribute__((swift_name("isFeatureSupported(featureName:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainManager")))
@interface Zkbrain_parserZKBrainManager : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainManager *shared __attribute__((swift_name("shared")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> audioDeviceDetected __attribute__((swift_name("audioDeviceDetected")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> brainData __attribute__((swift_name("brainData")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> commandResponse __attribute__((swift_name("commandResponse")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> connState __attribute__((swift_name("connState")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> connectedDevice __attribute__((swift_name("connectedDevice")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> currentHardwareError __attribute__((swift_name("currentHardwareError")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> dfuDevices __attribute__((swift_name("dfuDevices")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> disconnectedEvent __attribute__((swift_name("disconnectedEvent")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> gravityData __attribute__((swift_name("gravityData")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> hardwareError __attribute__((swift_name("hardwareError")));
@property void (^ _Nullable onAudioDeviceDetected)(Zkbrain_parserZKBrainDevice *) __attribute__((swift_name("onAudioDeviceDetected")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> otaProgress __attribute__((swift_name("otaProgress")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> otherDeviceData __attribute__((swift_name("otherDeviceData")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> otherDeviceStates __attribute__((swift_name("otherDeviceStates")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> quaternionData __attribute__((swift_name("quaternionData")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> rawdata __attribute__((swift_name("rawdata")));
@property (readonly) Zkbrain_parserZKBrainRecordManager *recordManager __attribute__((swift_name("recordManager")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> rrIntervalData __attribute__((swift_name("rrIntervalData")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> scanState __attribute__((swift_name("scanState")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> scannedDevices __attribute__((swift_name("scannedDevices")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBrainManager __attribute__((swift_name("init()")));
- (void)abortOta __attribute__((swift_name("abortOta()")));

/**
 * 清空当前日志文件
 */
- (BOOL)clearLog __attribute__((swift_name("clearLog()")));
- (void)connectDevice:(Zkbrain_parserZKBrainDevice *)device __attribute__((swift_name("connect(device:)")));
- (void)connectAddress:(NSString *)address __attribute__((swift_name("connect(address:)")));

/**
 * 🎧 唤醒或连接经典蓝牙音频通道 (iOS 引导跳转系统设置)
 */
- (void)connectAudioClassicMac:(NSString * _Nullable)classicMac __attribute__((swift_name("connectAudio(classicMac:)")));
- (void)connectBySnSn:(NSString *)sn __attribute__((swift_name("connectBySn(sn:)")));
- (void)disconnect __attribute__((swift_name("disconnect()")));
- (void)disconnectAddress:(NSString *)address __attribute__((swift_name("disconnect(address:)")));
- (void)emitBrainDataForTestingData:(Zkbrain_parserMultiBrainEeg *)data __attribute__((swift_name("emitBrainDataForTesting(data:)")));
- (void)emitRawDataForTestingRaw:(int32_t)raw __attribute__((swift_name("emitRawDataForTesting(raw:)")));
- (NSString * _Nullable)exportDiagnosticArchiveOutputPath:(NSString * _Nullable)outputPath __attribute__((swift_name("exportDiagnosticArchive(outputPath:)")));
- (NSString *)exportDiagnosticReport __attribute__((swift_name("exportDiagnosticReport()")));

/**
 * 获取当前所有落盘的日志完整文本（供调试页面查看或上传）
 */
- (NSString * _Nullable)getLogContent __attribute__((swift_name("getLogContent()")));

/**
 * 获取当前落盘日志的物理路径 (iOS 沙盒绝对路径)
 */
- (NSString * _Nullable)getLogFilePath __attribute__((swift_name("getLogFilePath()")));
- (void)doInitSdkConfig:(Zkbrain_parserZKBrainConfig *)sdkConfig __attribute__((swift_name("doInit(sdkConfig:)")));

/**
 * 🎧 检查当前 iOS 设备是否已接通蓝牙经典音频 (A2DP / HFP)
 * 注：iOS 底层经典蓝牙音频通道由系统蓝牙设置统一接管与维护
 */
- (BOOL)isAudioConnected __attribute__((swift_name("isAudioConnected()")));
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)observeValidDevicesPeriodicallyTime:(int64_t)time intervalMillis:(int64_t)intervalMillis __attribute__((swift_name("observeValidDevicesPeriodically(time:intervalMillis:)")));

/**
 * 🚀 一键跳转 iOS 系统蓝牙设置页面 (保证在主线程执行，且无需 canOpenURL 阻断)
 */
- (void)openBluetoothSettings __attribute__((swift_name("openBluetoothSettings()")));
- (void)queryHardwareErrorStatus __attribute__((swift_name("queryHardwareErrorStatus()")));
- (Zkbrain_parserZKBrainSelfCheckReport *)runSelfCheck __attribute__((swift_name("runSelfCheck()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)scanAndGetValidDevicesTimeoutMillis:(int64_t)timeoutMillis completionHandler:(void (^)(NSArray<Zkbrain_parserZKBrainDevice *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("scanAndGetValidDevices(timeoutMillis:completionHandler:)")));
- (void)sendConfigCommandConfig:(NSDictionary<NSString *, NSString *> *)config __attribute__((swift_name("sendConfigCommand(config:)")));
- (void)setConnectedDeviceForTestingDevice:(Zkbrain_parserZKBrainDevice * _Nullable)device __attribute__((swift_name("setConnectedDeviceForTesting(device:)")));
- (void)setConnectionStateForTestingState:(Zkbrain_parserZKBrainConnectionState *)state __attribute__((swift_name("setConnectionStateForTesting(state:)")));
- (void)setLogEnabledEnableConsole:(BOOL)enableConsole enableFile:(BOOL)enableFile __attribute__((swift_name("setLogEnabled(enableConsole:enableFile:)")));
- (void)startOtaUpgradeMacAddress:(NSString *)macAddress filePath:(NSString *)filePath targetSn:(NSString * _Nullable)targetSn __attribute__((swift_name("startOtaUpgrade(macAddress:filePath:targetSn:)")));
- (void)startScanTimeoutMillis:(int64_t)timeoutMillis isContinuous:(BOOL)isContinuous __attribute__((swift_name("startScan(timeoutMillis:isContinuous:)")));
- (void)startScanDfuTimeoutMillis:(int64_t)timeoutMillis targetSn:(NSString * _Nullable)targetSn deviceKey:(Zkbrain_parserKotlinByteArray * _Nullable)deviceKey __attribute__((swift_name("startScanDfu(timeoutMillis:targetSn:deviceKey:)")));
- (void)stopScan __attribute__((swift_name("stopScan()")));
- (void)stopScanDfu __attribute__((swift_name("stopScanDfu()")));
- (void)writeCommandAddress:(NSString *)address command:(Zkbrain_parserKotlinByteArray *)command __attribute__((swift_name("writeCommand(address:command:)")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("AccountOkResponse")))
@interface Zkbrain_parserAccountOkResponse : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserAccountOkResponseCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) BOOL ok __attribute__((swift_name("ok")));
- (instancetype)initWithOk:(BOOL)ok __attribute__((swift_name("init(ok:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserAccountOkResponse *)doCopyOk:(BOOL)ok __attribute__((swift_name("doCopy(ok:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("AccountOkResponse.Companion")))
@interface Zkbrain_parserAccountOkResponseCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserAccountOkResponseCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 5.2.3 异步基线创建已受理响应 (BaselineAcceptedResponse)
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselineAcceptedResponseData")))
@interface Zkbrain_parserBaselineAcceptedResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserBaselineAcceptedResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString * _Nullable deviceModel __attribute__((swift_name("deviceModel")));
@property (readonly) NSString * _Nullable fileKey __attribute__((swift_name("fileKey")));
@property (readonly) NSString * _Nullable sdkVersion __attribute__((swift_name("sdkVersion")));
@property (readonly) int32_t status __attribute__((swift_name("status")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithUserId:(NSString *)userId fileKey:(NSString * _Nullable)fileKey deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString * _Nullable)sdkVersion status:(int32_t)status __attribute__((swift_name("init(userId:fileKey:deviceModel:sdkVersion:status:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBaselineAcceptedResponseData *)doCopyUserId:(NSString *)userId fileKey:(NSString * _Nullable)fileKey deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString * _Nullable)sdkVersion status:(int32_t)status __attribute__((swift_name("doCopy(userId:fileKey:deviceModel:sdkVersion:status:)")));

/**
 * 5.2.3 异步基线创建已受理响应 (BaselineAcceptedResponse)
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 5.2.3 异步基线创建已受理响应 (BaselineAcceptedResponse)
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 5.2.3 异步基线创建已受理响应 (BaselineAcceptedResponse)
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 5.2.3 异步基线创建已受理响应 (BaselineAcceptedResponse)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselineAcceptedResponseData.Companion")))
@interface Zkbrain_parserBaselineAcceptedResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserBaselineAcceptedResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 5.2.3 异步基线创建已受理响应 (BaselineAcceptedResponse)
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 5.2.3 异步基线创建已受理响应 (BaselineAcceptedResponse)
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 5.2.1 生成基线预签名请求 (POST /api/v1/baseline/init)
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselinePresignRequest")))
@interface Zkbrain_parserBaselinePresignRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserBaselinePresignRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *deviceModel __attribute__((swift_name("deviceModel")));
@property (readonly) NSString *fileName __attribute__((swift_name("fileName")));
@property (readonly) NSString *sdkVersion __attribute__((swift_name("sdkVersion")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithUserId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion fileName:(NSString *)fileName __attribute__((swift_name("init(userId:deviceModel:sdkVersion:fileName:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBaselinePresignRequest *)doCopyUserId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion fileName:(NSString *)fileName __attribute__((swift_name("doCopy(userId:deviceModel:sdkVersion:fileName:)")));

/**
 * 5.2.1 生成基线预签名请求 (POST /api/v1/baseline/init)
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 5.2.1 生成基线预签名请求 (POST /api/v1/baseline/init)
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 5.2.1 生成基线预签名请求 (POST /api/v1/baseline/init)
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 5.2.1 生成基线预签名请求 (POST /api/v1/baseline/init)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselinePresignRequest.Companion")))
@interface Zkbrain_parserBaselinePresignRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserBaselinePresignRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 5.2.1 生成基线预签名请求 (POST /api/v1/baseline/init)
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 5.2.1 生成基线预签名请求 (POST /api/v1/baseline/init)
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 5.2.1 生成基线预签名响应
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselinePresignResponseData")))
@interface Zkbrain_parserBaselinePresignResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserBaselinePresignResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *fileKey __attribute__((swift_name("fileKey")));
@property (readonly) Zkbrain_parserPresignedInfoData * _Nullable presignedInfo __attribute__((swift_name("presignedInfo")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithUserId:(NSString *)userId fileKey:(NSString *)fileKey presignedInfo:(Zkbrain_parserPresignedInfoData * _Nullable)presignedInfo __attribute__((swift_name("init(userId:fileKey:presignedInfo:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBaselinePresignResponseData *)doCopyUserId:(NSString *)userId fileKey:(NSString *)fileKey presignedInfo:(Zkbrain_parserPresignedInfoData * _Nullable)presignedInfo __attribute__((swift_name("doCopy(userId:fileKey:presignedInfo:)")));

/**
 * 5.2.1 生成基线预签名响应
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 5.2.1 生成基线预签名响应
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 5.2.1 生成基线预签名响应
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 5.2.1 生成基线预签名响应
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselinePresignResponseData.Companion")))
@interface Zkbrain_parserBaselinePresignResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserBaselinePresignResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 5.2.1 生成基线预签名响应
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 5.2.1 生成基线预签名响应
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselineRequest")))
@interface Zkbrain_parserBaselineRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserBaselineRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString * _Nullable deviceId __attribute__((swift_name("deviceId")));
@property (readonly) Zkbrain_parserLong * _Nullable id __attribute__((swift_name("id")));
@property (readonly) NSString * _Nullable modelArgs __attribute__((swift_name("modelArgs")));
@property (readonly) NSString * _Nullable sdkVersion __attribute__((swift_name("sdkVersion")));
@property (readonly) NSString *sn __attribute__((swift_name("sn")));
@property (readonly) Zkbrain_parserInt * _Nullable status __attribute__((swift_name("status")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithId:(Zkbrain_parserLong * _Nullable)id userId:(NSString *)userId deviceId:(NSString * _Nullable)deviceId sn:(NSString *)sn modelArgs:(NSString * _Nullable)modelArgs sdkVersion:(NSString * _Nullable)sdkVersion status:(Zkbrain_parserInt * _Nullable)status __attribute__((swift_name("init(id:userId:deviceId:sn:modelArgs:sdkVersion:status:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBaselineRequest *)doCopyId:(Zkbrain_parserLong * _Nullable)id userId:(NSString *)userId deviceId:(NSString * _Nullable)deviceId sn:(NSString *)sn modelArgs:(NSString * _Nullable)modelArgs sdkVersion:(NSString * _Nullable)sdkVersion status:(Zkbrain_parserInt * _Nullable)status __attribute__((swift_name("doCopy(id:userId:deviceId:sn:modelArgs:sdkVersion:status:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselineRequest.Companion")))
@interface Zkbrain_parserBaselineRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserBaselineRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselineResponseData")))
@interface Zkbrain_parserBaselineResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserBaselineResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString * _Nullable createdAt __attribute__((swift_name("createdAt")));
@property (readonly) NSString * _Nullable deviceId __attribute__((swift_name("deviceId")));
@property (readonly) int64_t id __attribute__((swift_name("id")));
@property (readonly) NSString * _Nullable modelArgs __attribute__((swift_name("modelArgs")));
@property (readonly) NSString * _Nullable sdkVersion __attribute__((swift_name("sdkVersion")));
@property (readonly) NSString *sn __attribute__((swift_name("sn")));
@property (readonly) int32_t status __attribute__((swift_name("status")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithId:(int64_t)id userId:(NSString *)userId deviceId:(NSString * _Nullable)deviceId sn:(NSString *)sn createdAt:(NSString * _Nullable)createdAt modelArgs:(NSString * _Nullable)modelArgs sdkVersion:(NSString * _Nullable)sdkVersion status:(int32_t)status __attribute__((swift_name("init(id:userId:deviceId:sn:createdAt:modelArgs:sdkVersion:status:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBaselineResponseData *)doCopyId:(int64_t)id userId:(NSString *)userId deviceId:(NSString * _Nullable)deviceId sn:(NSString *)sn createdAt:(NSString * _Nullable)createdAt modelArgs:(NSString * _Nullable)modelArgs sdkVersion:(NSString * _Nullable)sdkVersion status:(int32_t)status __attribute__((swift_name("doCopy(id:userId:deviceId:sn:createdAt:modelArgs:sdkVersion:status:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselineResponseData.Companion")))
@interface Zkbrain_parserBaselineResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserBaselineResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 脑机云端分析服务 (Brainscape) 统一门面客户端 (Facade)
 *
 * 🌟 架构重构升级说明：
 * 本类作为向后兼容外观门面，底层已彻底解耦并拆分为两大专职客户端：
 * 1. [BrainscapeMobileApiClient]：专注个人版 / 移动端 (C端)，默认 Port 4173，纯 Bearer 鉴权；
 * 2. [BrainscapeEnterpriseApiClient]：专注企业版 / 主权云 (B端)，默认 Port 443，HMAC-SHA256 签名中间件。
 *
 * 现有老代码与测试用例可继续无缝使用本类，无需进行任何破坏性重构。
 */
__attribute__((swift_name("BrainscapeApiClient")))
@interface Zkbrain_parserBrainscapeApiClient : Zkbrain_parserBase
@property Zkbrain_parserBrainscapeClientConfig *config __attribute__((swift_name("config")));
@property (readonly) Zkbrain_parserBrainscapeEnterpriseApiClient *enterpriseClient __attribute__((swift_name("enterpriseClient")));
@property id<Zkbrain_parserBrainscapeTokenProvider> _Nullable externalTokenProvider __attribute__((swift_name("externalTokenProvider")));
@property (readonly) Zkbrain_parserBrainscapeMobileApiClient *mobileClient __attribute__((swift_name("mobileClient")));
- (instancetype)initWithInitialConfig:(Zkbrain_parserBrainscapeClientConfig *)initialConfig __attribute__((swift_name("init(initialConfig:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)addDeviceDevice:(Zkbrain_parserDeviceRequest *)device completionHandler:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("addDevice(device:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)changePasswordCurrentPassword:(NSString *)currentPassword newPassword:(NSString *)newPassword completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("changePassword(currentPassword:newPassword:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)createBaselineReq:(Zkbrain_parserBaselineRequest *)req completionHandler:(void (^)(Zkbrain_parserBaselineResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("createBaseline(req:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)ensureTokenWithCompletionHandler:(void (^)(Zkbrain_parserKotlinPair<NSString *, NSString *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("ensureToken(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getAccountMeWithCompletionHandler:(void (^)(Zkbrain_parserMobileUserAccount * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getAccountMe(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getBaselineBaselineId:(int64_t)baselineId completionHandler:(void (^)(Zkbrain_parserBaselineResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getBaseline(baselineId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getDeviceDeviceId:(NSString *)deviceId completionHandler:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getDevice(deviceId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getDeviceBySnSn:(NSString *)sn completionHandler:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getDeviceBySn(sn:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getDevicesByClientKeyClientKey:(NSString *)clientKey completionHandler:(void (^)(NSArray<Zkbrain_parserDeviceResponseData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getDevicesByClientKey(clientKey:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getDevicesByUserIdUserId:(NSString *)userId completionHandler:(void (^)(NSArray<Zkbrain_parserDeviceResponseData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getDevicesByUserId(userId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getReportPresignSessionId:(NSString *)sessionId completionHandler:(void (^)(Zkbrain_parserReportPresignResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getReportPresign(sessionId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getSessionSessionId:(NSString *)sessionId isRetry:(BOOL)isRetry completionHandler:(void (^)(Zkbrain_parserSessionDetailResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getSession(sessionId:isRetry:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getSessionsByUserIdUserId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset completionHandler:(void (^)(NSArray<Zkbrain_parserSessionDetailResponseData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getSessionsByUserId(userId:limit:offset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getUserBaselineBaselineId:(int64_t)baselineId completionHandler:(void (^)(Zkbrain_parserUserBaselineResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getUserBaseline(baselineId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getUserBaselineUserId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion completionHandler:(void (^)(Zkbrain_parserUserBaselineResponseData * _Nullable_result, NSError * _Nullable))completionHandler __attribute__((swift_name("getUserBaseline(userId:deviceModel:sdkVersion:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getUserBaselinesUserId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset completionHandler:(void (^)(NSArray<Zkbrain_parserUserBaselineResponseData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getUserBaselines(userId:limit:offset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doInitBaselineReq:(Zkbrain_parserBaselinePresignRequest *)req completionHandler:(void (^)(Zkbrain_parserBaselinePresignResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("doInitBaseline(req:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doInitSessionReq:(Zkbrain_parserInitSessionRequest *)req completionHandler:(void (^)(Zkbrain_parserInitSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("doInitSession(req:completionHandler:)")));
- (void)invalidateToken __attribute__((swift_name("invalidateToken()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listDevicesPage:(int32_t)page pageSize:(int32_t)pageSize userId:(NSString * _Nullable)userId sn:(NSString * _Nullable)sn createTimeStart:(NSString * _Nullable)createTimeStart createTimeEnd:(NSString * _Nullable)createTimeEnd completionHandler:(void (^)(Zkbrain_parserPaginatedDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listDevices(page:pageSize:userId:sn:createTimeStart:createTimeEnd:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listSessionsPage:(int32_t)page pageSize:(int32_t)pageSize status:(Zkbrain_parserInt * _Nullable)status keyword:(NSString * _Nullable)keyword startTime:(NSString * _Nullable)startTime endTime:(NSString * _Nullable)endTime completionHandler:(void (^)(Zkbrain_parserPaginatedSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listSessions(page:pageSize:status:keyword:startTime:endTime:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)loginWithCompletionHandler:(void (^)(Zkbrain_parserTokenResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("login(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)loginMobileReq:(Zkbrain_parserMobileLoginRequest *)req completionHandler:(void (^)(Zkbrain_parserMobileLoginResponse * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("loginMobile(req:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)logoutMobileWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("logoutMobile(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)pollSessionUntilCompleteSessionId:(NSString *)sessionId intervalMs:(int64_t)intervalMs maxWaitMs:(int64_t)maxWaitMs onProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onProgress completionHandler:(void (^)(Zkbrain_parserSessionDetailResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("pollSessionUntilComplete(sessionId:intervalMs:maxWaitMs:onProgress:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)registerMobileReq:(Zkbrain_parserMobileRegisterRequest *)req completionHandler:(void (^)(Zkbrain_parserMobileRegisterResponse * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("registerMobile(req:completionHandler:)")));
- (void)setExternalTokenToken:(NSString *)token signatureSecret:(NSString *)signatureSecret expiresInSeconds:(int32_t)expiresInSeconds __attribute__((swift_name("setExternalToken(token:signatureSecret:expiresInSeconds:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)startSessionSessionId:(NSString *)sessionId language:(NSString *)language completionHandler:(void (^)(Zkbrain_parserStartSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("startSession(sessionId:language:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)submitBaselineReq:(Zkbrain_parserCreateBaselineRequest *)req completionHandler:(void (^)(Zkbrain_parserBaselineAcceptedResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("submitBaseline(req:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)syncDevicesWithCompletionHandler:(void (^)(Zkbrain_parserDeviceSyncResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("syncDevices(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)updateDeviceDeviceId:(NSString *)deviceId device:(Zkbrain_parserDeviceRequest *)device completionHandler:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("updateDevice(deviceId:device:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)updateDeviceDeviceId:(NSString *)deviceId device:(Zkbrain_parserDeviceResponseData *)device completionHandler_:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("updateDevice(deviceId:device:completionHandler_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)updateProfileName:(NSString *)name completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("updateProfile(name:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)uploadToPresignedUrlPresignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo fileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes fileName:(NSString *)fileName onProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onProgress completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("uploadToPresignedUrl(presignedInfo:fileBytes:fileName:onProgress:completionHandler:)")));
@end

__attribute__((swift_name("KotlinThrowable")))
@interface Zkbrain_parserKotlinThrowable : Zkbrain_parserBase
@property (readonly) Zkbrain_parserKotlinThrowable * _Nullable cause __attribute__((swift_name("cause")));
@property (readonly) NSString * _Nullable message __attribute__((swift_name("message")));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (instancetype)initWithMessage:(NSString * _Nullable)message __attribute__((swift_name("init(message:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithCause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(cause:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithMessage:(NSString * _Nullable)message cause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(message:cause:)"))) __attribute__((objc_designated_initializer));

/**
 * @note annotations
 *   kotlin.experimental.ExperimentalNativeApi
*/
- (Zkbrain_parserKotlinArray<NSString *> *)getStackTrace __attribute__((swift_name("getStackTrace()")));
- (void)printStackTrace __attribute__((swift_name("printStackTrace()")));
- (NSString *)description __attribute__((swift_name("description()")));
- (NSError *)asError __attribute__((swift_name("asError()")));
@end

__attribute__((swift_name("KotlinException")))
@interface Zkbrain_parserKotlinException : Zkbrain_parserKotlinThrowable
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (instancetype)initWithMessage:(NSString * _Nullable)message __attribute__((swift_name("init(message:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithCause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(cause:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithMessage:(NSString * _Nullable)message cause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(message:cause:)"))) __attribute__((objc_designated_initializer));
@end


/**
 * 脑机云端 API 统一结构化业务异常
 */
__attribute__((swift_name("BrainscapeApiException")))
@interface Zkbrain_parserBrainscapeApiException : Zkbrain_parserKotlinException
@property (readonly) NSString *code __attribute__((swift_name("code")));
@property (readonly) NSString *friendlyMessage __attribute__((swift_name("friendlyMessage")));
@property (readonly) Zkbrain_parserInt * _Nullable httpStatus __attribute__((swift_name("httpStatus")));
@property (readonly) BOOL isAuthError __attribute__((swift_name("isAuthError")));
@property (readonly) BOOL isBaselineError __attribute__((swift_name("isBaselineError")));
@property (readonly) BOOL isDeviceError __attribute__((swift_name("isDeviceError")));
@property (readonly) BOOL isQualityError __attribute__((swift_name("isQualityError")));
@property (readonly) BOOL isSessionConflict __attribute__((swift_name("isSessionConflict")));
@property (readonly) NSString *rawMessage __attribute__((swift_name("rawMessage")));
- (instancetype)initWithCode:(NSString *)code rawMessage:(NSString *)rawMessage httpStatus:(Zkbrain_parserInt * _Nullable)httpStatus friendlyMessage:(NSString *)friendlyMessage __attribute__((swift_name("init(code:rawMessage:httpStatus:friendlyMessage:)"))) __attribute__((objc_designated_initializer));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (instancetype)new __attribute__((unavailable));
- (instancetype)initWithMessage:(NSString * _Nullable)message __attribute__((swift_name("init(message:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
- (instancetype)initWithCause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(cause:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
- (instancetype)initWithMessage:(NSString * _Nullable)message cause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(message:cause:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
@end


/** 企业版客户端配置 (同时兼容 clientId 与 clientKey；支持代理令牌模式下留空凭证，支持预签名直传单域名代理重写) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BrainscapeClientConfig")))
@interface Zkbrain_parserBrainscapeClientConfig : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserBrainscapeClientConfigCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *baseUrl __attribute__((swift_name("baseUrl")));
@property (readonly) NSString *clientId __attribute__((swift_name("clientId")));
@property (readonly) NSString *clientKey __attribute__((swift_name("clientKey")));
@property (readonly) NSString *clientSecret __attribute__((swift_name("clientSecret")));
@property (readonly) NSString * _Nullable presignedUploadProxyBaseUrl __attribute__((swift_name("presignedUploadProxyBaseUrl")));
@property (readonly) NSString *(^ _Nullable presignedUrlRewriter)(NSString *) __attribute__((swift_name("presignedUrlRewriter")));
@property (readonly) int64_t timeoutMs __attribute__((swift_name("timeoutMs")));
- (instancetype)initWithBaseUrl:(NSString *)baseUrl clientKey:(NSString *)clientKey clientSecret:(NSString *)clientSecret timeoutMs:(int64_t)timeoutMs clientId:(NSString *)clientId presignedUploadProxyBaseUrl:(NSString * _Nullable)presignedUploadProxyBaseUrl presignedUrlRewriter:(NSString *(^ _Nullable)(NSString *))presignedUrlRewriter __attribute__((swift_name("init(baseUrl:clientKey:clientSecret:timeoutMs:clientId:presignedUploadProxyBaseUrl:presignedUrlRewriter:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBrainscapeClientConfig *)doCopyBaseUrl:(NSString *)baseUrl clientKey:(NSString *)clientKey clientSecret:(NSString *)clientSecret timeoutMs:(int64_t)timeoutMs clientId:(NSString *)clientId presignedUploadProxyBaseUrl:(NSString * _Nullable)presignedUploadProxyBaseUrl presignedUrlRewriter:(NSString *(^ _Nullable)(NSString *))presignedUrlRewriter __attribute__((swift_name("doCopy(baseUrl:clientKey:clientSecret:timeoutMs:clientId:presignedUploadProxyBaseUrl:presignedUrlRewriter:)")));

/** 企业版客户端配置 (同时兼容 clientId 与 clientKey；支持代理令牌模式下留空凭证，支持预签名直传单域名代理重写) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 企业版客户端配置 (同时兼容 clientId 与 clientKey；支持代理令牌模式下留空凭证，支持预签名直传单域名代理重写) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 企业版客户端配置 (同时兼容 clientId 与 clientKey；支持代理令牌模式下留空凭证，支持预签名直传单域名代理重写) */
- (NSString *)description __attribute__((swift_name("description()")));

/** 移动端单域名合规代理：将预签名上传 URL 的协议+域名重写为客户统一代理前缀（保留原路径与查询签名参数） */

/** 自定义预签名上传 URL 重写器（优先级高于 [presignedUploadProxyBaseUrl]） */
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BrainscapeClientConfig.Companion")))
@interface Zkbrain_parserBrainscapeClientConfigCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserBrainscapeClientConfigCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/** 客户服务端代理令牌模式专用配置 (App 端无需配置 clientId / clientSecret) */
- (Zkbrain_parserBrainscapeClientConfig *)forProxyTokenBaseUrl:(NSString *)baseUrl timeoutMs:(int64_t)timeoutMs presignedUploadProxyBaseUrl:(NSString * _Nullable)presignedUploadProxyBaseUrl presignedUrlRewriter:(NSString *(^ _Nullable)(NSString *))presignedUrlRewriter __attribute__((swift_name("forProxyToken(baseUrl:timeoutMs:presignedUploadProxyBaseUrl:presignedUrlRewriter:)")));
@end


/**
 * Brainscape 企业版 / 大客户与科研主权云 (B端) 官方 REST API 客户端
 * 100% 覆盖 API_DOCUMENTATION.zh-CN_dev_guide.md 规范接口体系
 * - 默认服务基地址: https://brainscape.zktecoiot.com/api/v1 (Port 443)
 * - 基于 ClientKey + ClientSecret 凭证鉴权与生命周期缓存
 * - 自动化防重放与 HMAC-SHA256 签名机制 (x-nonce, x-timestamp, x-signature)
 * - 覆盖设备档案注册、白名单同步、科研基线、数字信封直传与全套企业级分析流转
 * - 所有请求强制运行于 Dispatchers.Default 后台协程
 */
__attribute__((swift_name("BrainscapeEnterpriseApiClient")))
@interface Zkbrain_parserBrainscapeEnterpriseApiClient : Zkbrain_parserBase
@property Zkbrain_parserBrainscapeClientConfig *config __attribute__((swift_name("config")));
@property id<Zkbrain_parserBrainscapeTokenProvider> _Nullable externalTokenProvider __attribute__((swift_name("externalTokenProvider")));
- (instancetype)initWithConfig:(Zkbrain_parserBrainscapeClientConfig *)config __attribute__((swift_name("init(config:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)addDeviceDevice:(Zkbrain_parserDeviceRequest *)device completionHandler:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("addDevice(device:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)createBaselineReq:(Zkbrain_parserBaselineRequest *)req completionHandler:(void (^)(Zkbrain_parserBaselineResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("createBaseline(req:completionHandler:)")));

/**
 * 确保有效 Token 存在 (内置 Mutex 并发防击穿)
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)ensureTokenWithCompletionHandler:(void (^)(Zkbrain_parserKotlinPair<NSString *, NSString *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("ensureToken(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getBaselineBaselineId:(int64_t)baselineId completionHandler:(void (^)(Zkbrain_parserBaselineResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getBaseline(baselineId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getDeviceBySnSn:(NSString *)sn completionHandler:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getDeviceBySn(sn:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getReportPresignSessionId:(NSString *)sessionId completionHandler:(void (^)(Zkbrain_parserReportPresignResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getReportPresign(sessionId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getSessionSessionId:(NSString *)sessionId completionHandler:(void (^)(Zkbrain_parserSessionDetailResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getSession(sessionId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getUserBaselineBaselineId:(int64_t)baselineId completionHandler:(void (^)(Zkbrain_parserUserBaselineResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getUserBaseline(baselineId:completionHandler:)")));

/**
 * 5.2.4 按 (userId, deviceModel, sdkVersion) 三元组获取用户基线 (不存在返回 404 时优雅返回 null)
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getUserBaselineUserId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion completionHandler:(void (^)(Zkbrain_parserUserBaselineResponseData * _Nullable_result, NSError * _Nullable))completionHandler __attribute__((swift_name("getUserBaseline(userId:deviceModel:sdkVersion:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getUserBaselinesUserId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset completionHandler:(void (^)(NSArray<Zkbrain_parserUserBaselineResponseData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getUserBaselines(userId:limit:offset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getUserSessionsUserId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset completionHandler:(void (^)(NSArray<Zkbrain_parserSessionDetailResponseData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getUserSessions(userId:limit:offset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doInitBaselineReq:(Zkbrain_parserBaselinePresignRequest *)req completionHandler:(void (^)(Zkbrain_parserBaselinePresignResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("doInitBaseline(req:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doInitSessionReq:(Zkbrain_parserInitSessionRequest *)req completionHandler:(void (^)(Zkbrain_parserInitSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("doInitSession(req:completionHandler:)")));

/**
 * 强制清除本地缓存的 API Token 与 SignatureSecret
 */
- (void)invalidateToken __attribute__((swift_name("invalidateToken()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listDevicesPage:(int32_t)page pageSize:(int32_t)pageSize userId:(NSString * _Nullable)userId sn:(NSString * _Nullable)sn createTimeStart:(NSString * _Nullable)createTimeStart createTimeEnd:(NSString * _Nullable)createTimeEnd completionHandler:(void (^)(Zkbrain_parserPaginatedDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listDevices(page:pageSize:userId:sn:createTimeStart:createTimeEnd:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listSessionsPage:(int32_t)page pageSize:(int32_t)pageSize status:(Zkbrain_parserInt * _Nullable)status keyword:(NSString * _Nullable)keyword startTime:(NSString * _Nullable)startTime endTime:(NSString * _Nullable)endTime completionHandler:(void (^)(Zkbrain_parserPaginatedSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listSessions(page:pageSize:status:keyword:startTime:endTime:completionHandler:)")));

/**
 * 开发者凭据登录 (POST /api/v1/auth/token)
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)loginWithCompletionHandler:(void (^)(Zkbrain_parserTokenResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("login(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)pollSessionUntilCompleteSessionId:(NSString *)sessionId intervalMs:(int64_t)intervalMs maxWaitMs:(int64_t)maxWaitMs onProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onProgress completionHandler:(void (^)(Zkbrain_parserSessionDetailResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("pollSessionUntilComplete(sessionId:intervalMs:maxWaitMs:onProgress:completionHandler:)")));

/**
 * 直接注入来自企业业务后端的 API Token 与签名密钥 (服务端代理令牌模式)
 */
- (void)setExternalTokenToken:(NSString *)token signatureSecret:(NSString *)signatureSecret expiresInSeconds:(int32_t)expiresInSeconds __attribute__((swift_name("setExternalToken(token:signatureSecret:expiresInSeconds:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)startSessionSessionId:(NSString *)sessionId language:(NSString *)language completionHandler:(void (^)(Zkbrain_parserStartSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("startSession(sessionId:language:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)submitBaselineReq:(Zkbrain_parserCreateBaselineRequest *)req completionHandler:(void (^)(Zkbrain_parserBaselineAcceptedResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("submitBaseline(req:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)syncDevicesWithCompletionHandler:(void (^)(Zkbrain_parserDeviceSyncResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("syncDevices(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)updateDeviceDeviceId:(NSString *)deviceId device:(Zkbrain_parserDeviceRequest *)device completionHandler:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("updateDevice(deviceId:device:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)updateDeviceDeviceId:(NSString *)deviceId device:(Zkbrain_parserDeviceResponseData *)device completionHandler_:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("updateDevice(deviceId:device:completionHandler_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)uploadToPresignedUrlPresignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo fileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes fileName:(NSString *)fileName onProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onProgress completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("uploadToPresignedUrl(presignedInfo:fileBytes:fileName:onProgress:completionHandler:)")));

/**
 * 外部代理令牌提供者 (文档推荐架构：客户端后端向主权云登录并缓存令牌，App 仅从业务后端拉取)
 */
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BrainscapeErrorCodes")))
@interface Zkbrain_parserBrainscapeErrorCodes : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserBrainscapeErrorCodes *shared __attribute__((swift_name("shared")));
@property (readonly) NSString *ANALYSIS_UNFINISHED __attribute__((swift_name("ANALYSIS_UNFINISHED")));
@property (readonly) NSString *BASELINE_NOT_FOUND __attribute__((swift_name("BASELINE_NOT_FOUND")));
@property (readonly) NSString *BASELINE_PRESIGN_FAILED __attribute__((swift_name("BASELINE_PRESIGN_FAILED")));
@property (readonly) NSString *BASELINE_SUBMIT_FAILED __attribute__((swift_name("BASELINE_SUBMIT_FAILED")));
@property (readonly) NSString *BASELINE_TENANT_MISSING __attribute__((swift_name("BASELINE_TENANT_MISSING")));
@property (readonly) NSString *CLIENT_KEY_INVALID __attribute__((swift_name("CLIENT_KEY_INVALID")));
@property (readonly) NSString *CLIENT_KEY_SESSION_MISMATCH __attribute__((swift_name("CLIENT_KEY_SESSION_MISMATCH")));
@property (readonly) NSString *CLIENT_UNAUTHORIZED_API __attribute__((swift_name("CLIENT_UNAUTHORIZED_API")));
@property (readonly) NSString *DATABASE_ERROR __attribute__((swift_name("DATABASE_ERROR")));
@property (readonly) NSString *DEVICE_MISMATCH_TENANT __attribute__((swift_name("DEVICE_MISMATCH_TENANT")));
@property (readonly) NSString *DEVICE_MISMATCH_USER __attribute__((swift_name("DEVICE_MISMATCH_USER")));
@property (readonly) NSString *DEVICE_NOT_FOUND __attribute__((swift_name("DEVICE_NOT_FOUND")));
@property (readonly) NSString *DEVICE_NOT_FOUND_BY_SN __attribute__((swift_name("DEVICE_NOT_FOUND_BY_SN")));
@property (readonly) NSString *ERR_ANALYSIS_FAILED __attribute__((swift_name("ERR_ANALYSIS_FAILED")));
@property (readonly) NSString *ERR_ANALYSIS_TIMEOUT __attribute__((swift_name("ERR_ANALYSIS_TIMEOUT")));
@property (readonly) NSString *ERR_CLIENT_NOT_CONFIGURED __attribute__((swift_name("ERR_CLIENT_NOT_CONFIGURED")));
@property (readonly) NSString *ERR_DEVICE_NOT_CONNECTED __attribute__((swift_name("ERR_DEVICE_NOT_CONNECTED")));
@property (readonly) NSString *ERR_HTTP_STATUS __attribute__((swift_name("ERR_HTTP_STATUS")));
@property (readonly) NSString *ERR_QUALITY_VALIDATION_FAILED __attribute__((swift_name("ERR_QUALITY_VALIDATION_FAILED")));
@property (readonly) NSString *ERR_S3_UPLOAD __attribute__((swift_name("ERR_S3_UPLOAD")));
@property (readonly) NSString *FOREIGN_KEY_VIOLATION __attribute__((swift_name("FOREIGN_KEY_VIOLATION")));
@property (readonly) NSString *INVALID_API_TOKEN __attribute__((swift_name("INVALID_API_TOKEN")));
@property (readonly) NSString *INVALID_CLIENT_CREDENTIALS __attribute__((swift_name("INVALID_CLIENT_CREDENTIALS")));
@property (readonly) NSString *INVALID_SIGNATURE __attribute__((swift_name("INVALID_SIGNATURE")));
@property (readonly) NSString *MISSING_API_TOKEN __attribute__((swift_name("MISSING_API_TOKEN")));
@property (readonly) NSString *PRESIGNED_INFO_MISSING __attribute__((swift_name("PRESIGNED_INFO_MISSING")));
@property (readonly) NSString *RATE_LIMIT_EXCEEDED __attribute__((swift_name("RATE_LIMIT_EXCEEDED")));
@property (readonly) NSString *REPORT_FORBIDDEN_FOR_TENANT __attribute__((swift_name("REPORT_FORBIDDEN_FOR_TENANT")));
@property (readonly) NSString *REPORT_UNAVAILABLE __attribute__((swift_name("REPORT_UNAVAILABLE")));
@property (readonly) NSString *REQUEST_INVALID_REPLAY __attribute__((swift_name("REQUEST_INVALID_REPLAY")));
@property (readonly) NSString *RESOURCE_ALREADY_EXISTS __attribute__((swift_name("RESOURCE_ALREADY_EXISTS")));
@property (readonly) NSString *SESSION_ALREADY_STARTED __attribute__((swift_name("SESSION_ALREADY_STARTED")));
@property (readonly) NSString *SESSION_INIT_FAILED __attribute__((swift_name("SESSION_INIT_FAILED")));
@property (readonly) NSString *SESSION_NOT_FOUND __attribute__((swift_name("SESSION_NOT_FOUND")));
@property (readonly) NSString *SESSION_PROCESS_FAILED __attribute__((swift_name("SESSION_PROCESS_FAILED")));
@property (readonly) NSString *SESSION_TENANT_MISSING __attribute__((swift_name("SESSION_TENANT_MISSING")));
@property (readonly) NSString *SIGNATURE_HEADERS_INVALID __attribute__((swift_name("SIGNATURE_HEADERS_INVALID")));
@property (readonly) NSString *SIGNATURE_INVALID __attribute__((swift_name("SIGNATURE_INVALID")));
@property (readonly) NSString *SIGNATURE_REPLAY_DETECTED __attribute__((swift_name("SIGNATURE_REPLAY_DETECTED")));
@property (readonly) NSString *SIGNATURE_TIMESTAMP_EXPIRED __attribute__((swift_name("SIGNATURE_TIMESTAMP_EXPIRED")));
@property (readonly) NSString *SIGNATURE_VERIFY_UNAVAILABLE __attribute__((swift_name("SIGNATURE_VERIFY_UNAVAILABLE")));
@property (readonly) NSString *SUCCESS __attribute__((swift_name("SUCCESS")));
@property (readonly) NSString *SYNC_TENANT_FAILED __attribute__((swift_name("SYNC_TENANT_FAILED")));
@property (readonly) NSString *TENANT_NOT_EXIST __attribute__((swift_name("TENANT_NOT_EXIST")));
@property (readonly) NSString *TENANT_NOT_FOUND __attribute__((swift_name("TENANT_NOT_FOUND")));
@property (readonly) NSString *TOKEN_EXPIRED __attribute__((swift_name("TOKEN_EXPIRED")));
@property (readonly) NSString *TOKEN_VERIFICATION_FAILED __attribute__((swift_name("TOKEN_VERIFICATION_FAILED")));
@property (readonly) NSString *VALIDATION_ERROR __attribute__((swift_name("VALIDATION_ERROR")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)brainscapeErrorCodes __attribute__((swift_name("init()")));

/**
 * 将官方响应码转译为精准、友好的中文排查指导建议
 */
- (NSString *)toFriendlyMessageCode:(NSString *)code rawMessage:(NSString *)rawMessage __attribute__((swift_name("toFriendlyMessage(code:rawMessage:)")));
@end


/**
 * Brainscape 个人版 / 移动端 (C端) 专用 REST API 客户端
 * 严格遵循移动端标准开放接口规范体系
 * - 默认服务基地址: https://brainscape.zktecoiot.com:4173/api/v1 (Port 4173)
 * - 纯 Bearer Token 机制 (无 ClientId / ClientSecret，无 HMAC 签名，无 Nonce/Timestamp 防重放负担)
 * - 涵盖个人端注册、邮箱登录、个人资料、会话生命周期、S3/直接上传、报告列表与轮询
 * - 所有请求强制运行于 Dispatchers.Default 后台协程，彻底杜绝主线程 NetworkOnMainThreadException
 */
__attribute__((swift_name("BrainscapeMobileApiClient")))
@interface Zkbrain_parserBrainscapeMobileApiClient : Zkbrain_parserBase
@property Zkbrain_parserBrainscapeMobileConfig *config __attribute__((swift_name("config")));
@property (readonly) NSString * _Nullable token __attribute__((swift_name("token")));
- (instancetype)initWithConfig:(Zkbrain_parserBrainscapeMobileConfig *)config __attribute__((swift_name("init(config:)"))) __attribute__((objc_designated_initializer));

/**
 * 修改个人密码 (POST /api/v1/account/password) - 返回 {"ok":true}
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)changePasswordCurrentPassword:(NSString *)currentPassword newPassword:(NSString *)newPassword completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("changePassword(currentPassword:newPassword:completionHandler:)")));

/**
 * 🌟 下载个人版专属 HTML 报告内容
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchReportHtmlSessionId:(NSString *)sessionId lang:(NSString *)lang completionHandler:(void (^)(NSString * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchReportHtml(sessionId:lang:completionHandler:)")));

/**
 * 获取个人资料 (GET /api/v1/account/me) - 返回普通 JSON，无包装
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getAccountMeWithCompletionHandler:(void (^)(Zkbrain_parserMobileUserAccount * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getAccountMe(completionHandler:)")));

/**
 * 获取个人版专属 HTML 报告 URL (GET /reports/{sessionId}/html?lang={lang})
 */
- (NSString *)getReportHtmlUrlSessionId:(NSString *)sessionId lang:(NSString *)lang __attribute__((swift_name("getReportHtmlUrl(sessionId:lang:)")));

/**
 * 查询个人会话状态与分析结果 (GET /api/v1/session/{sessionId})
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getSessionSessionId:(NSString *)sessionId completionHandler:(void (^)(Zkbrain_parserSessionDetailResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getSession(sessionId:completionHandler:)")));

/**
 * 获取个人用户的云端会话列表 (GET /api/v1/session/user/{userId})
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getSessionsByUserIdUserId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset completionHandler:(void (^)(NSArray<Zkbrain_parserSessionDetailResponseData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getSessionsByUserId(userId:limit:offset:completionHandler:)")));

/**
 * 初始化个人会话 (POST /api/v1/session/init)
 * 移动端接口约定：字段为小写 filename，排除 sn
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doInitSessionReq:(Zkbrain_parserInitSessionRequest *)req completionHandler:(void (^)(Zkbrain_parserInitSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("doInitSession(req:completionHandler:)")));

/**
 * 清除本地个人 Token
 */
- (void)invalidateToken __attribute__((swift_name("invalidateToken()")));

/**
 * 分页查询会话历史 (GET /api/v1/session/list)
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listSessionsPage:(int32_t)page pageSize:(int32_t)pageSize status:(Zkbrain_parserInt * _Nullable)status keyword:(NSString * _Nullable)keyword startTime:(NSString * _Nullable)startTime endTime:(NSString * _Nullable)endTime completionHandler:(void (^)(Zkbrain_parserPaginatedSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listSessions(page:pageSize:status:keyword:startTime:endTime:completionHandler:)")));

/**
 * 个人版登录 (POST /api/v1/mobile/login)
 * 传入邮箱与密码换取 Bearer access_token
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)loginReq:(Zkbrain_parserMobileLoginRequest *)req completionHandler:(void (^)(Zkbrain_parserMobileLoginResponse * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("login(req:completionHandler:)")));

/**
 * 退出登录 (POST /api/v1/account/logout)
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)logoutWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("logout(completionHandler:)")));

/**
 * 自动轮询直到会话完成
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)pollSessionUntilCompleteSessionId:(NSString *)sessionId maxRetries:(int32_t)maxRetries delayMs:(int64_t)delayMs onProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onProgress completionHandler:(void (^)(Zkbrain_parserSessionDetailResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("pollSessionUntilComplete(sessionId:maxRetries:delayMs:onProgress:completionHandler:)")));

/**
 * 个人版注册 (POST /api/v1/mobile/register)
 * 注册即返回个人版 access_token
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)registerReq:(Zkbrain_parserMobileRegisterRequest *)req completionHandler:(void (^)(Zkbrain_parserMobileRegisterResponse * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("register(req:completionHandler:)")));

/**
 * 手动注入或恢复个人 Token
 */
- (void)setTokenToken:(NSString *)token expiresInSeconds:(int32_t)expiresInSeconds __attribute__((swift_name("setToken(token:expiresInSeconds:)")));

/**
 * 开始个人会话处理 (POST /api/v1/session/{sessionId})
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)startSessionSessionId:(NSString *)sessionId language:(NSString *)language completionHandler:(void (^)(Zkbrain_parserStartSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("startSession(sessionId:language:completionHandler:)")));

/**
 * 修改个人资料 (PATCH /api/v1/account/me) - 返回 {"ok":true}
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)updateProfileName:(NSString *)name completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("updateProfile(name:completionHandler:)")));

/**
 * 上传脑电包至预签名 URL (支持 POST multipart/form-data 及外部 S3 PUT 直传)
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)uploadToPresignedUrlPresignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo fileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes fileName:(NSString *)fileName onProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *))onProgress completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("uploadToPresignedUrl(presignedInfo:fileBytes:fileName:onProgress:completionHandler:)")));

/** 当前绑定的个人账号 Access Token */
@end


/**
 * 个人版 / 移动端专用客户端配置项
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BrainscapeMobileConfig")))
@interface Zkbrain_parserBrainscapeMobileConfig : Zkbrain_parserBase
@property (readonly) NSString *baseUrl __attribute__((swift_name("baseUrl")));
@property (readonly) int64_t timeoutMs __attribute__((swift_name("timeoutMs")));
- (instancetype)initWithBaseUrl:(NSString *)baseUrl timeoutMs:(int64_t)timeoutMs __attribute__((swift_name("init(baseUrl:timeoutMs:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBrainscapeMobileConfig *)doCopyBaseUrl:(NSString *)baseUrl timeoutMs:(int64_t)timeoutMs __attribute__((swift_name("doCopy(baseUrl:timeoutMs:)")));

/**
 * 个人版 / 移动端专用客户端配置项
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 个人版 / 移动端专用客户端配置项
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 个人版 / 移动端专用客户端配置项
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * Brainscape REST API 通用响应结构与核心会话模型
 * 供个人版 (Mobile / C端) 与 企业版 (Enterprise / B端) 100% 共享复用
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BrainscapeResponse")))
@interface Zkbrain_parserBrainscapeResponse<T> : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserBrainscapeResponseCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *code __attribute__((swift_name("code")));
@property (readonly) T _Nullable data __attribute__((swift_name("data")));
@property (readonly) NSString *message __attribute__((swift_name("message")));
- (instancetype)initWithCode:(NSString *)code message:(NSString *)message data:(T _Nullable)data __attribute__((swift_name("init(code:message:data:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBrainscapeResponse<T> *)doCopyCode:(NSString *)code message:(NSString *)message data:(T _Nullable)data __attribute__((swift_name("doCopy(code:message:data:)")));

/**
 * Brainscape REST API 通用响应结构与核心会话模型
 * 供个人版 (Mobile / C端) 与 企业版 (Enterprise / B端) 100% 共享复用
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * Brainscape REST API 通用响应结构与核心会话模型
 * 供个人版 (Mobile / C端) 与 企业版 (Enterprise / B端) 100% 共享复用
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * Brainscape REST API 通用响应结构与核心会话模型
 * 供个人版 (Mobile / C端) 与 企业版 (Enterprise / B端) 100% 共享复用
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * Brainscape REST API 通用响应结构与核心会话模型
 * 供个人版 (Mobile / C端) 与 企业版 (Enterprise / B端) 100% 共享复用
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BrainscapeResponseCompanion")))
@interface Zkbrain_parserBrainscapeResponseCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserBrainscapeResponseCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Brainscape REST API 通用响应结构与核心会话模型
 * 供个人版 (Mobile / C端) 与 企业版 (Enterprise / B端) 100% 共享复用
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * Brainscape REST API 通用响应结构与核心会话模型
 * 供个人版 (Mobile / C端) 与 企业版 (Enterprise / B端) 100% 共享复用
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializerTypeParamsSerializers:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKotlinx_serialization_coreKSerializer>> *)typeParamsSerializers __attribute__((swift_name("serializer(typeParamsSerializers:)")));

/**
 * Brainscape REST API 通用响应结构与核心会话模型
 * 供个人版 (Mobile / C端) 与 企业版 (Enterprise / B端) 100% 共享复用
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializerTypeSerial0:(id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)typeSerial0 __attribute__((swift_name("serializer(typeSerial0:)")));
@end


/**
 * 外部令牌提供者接口 (支持文档推荐的“客户服务端代理令牌模式”)
 * 当客户端由自身业务后端获取 Token 与 SignatureSecret 时实现该回调，SDK 在初始或 401 失效时自动拉取最新凭据
 */
__attribute__((swift_name("BrainscapeTokenProvider")))
@protocol Zkbrain_parserBrainscapeTokenProvider
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchTokenWithCompletionHandler:(void (^)(Zkbrain_parserTokenResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchToken(completionHandler:)")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ChangePasswordRequest")))
@interface Zkbrain_parserChangePasswordRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserChangePasswordRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *current_password __attribute__((swift_name("current_password")));
@property (readonly, getter=doNew_password) NSString *new_password __attribute__((swift_name("new_password")));
- (instancetype)initWithCurrent_password:(NSString *)current_password new_password:(NSString *)new_password __attribute__((swift_name("init(current_password:new_password:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserChangePasswordRequest *)doCopyCurrent_password:(NSString *)current_password new_password:(NSString *)new_password __attribute__((swift_name("doCopy(current_password:new_password:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ChangePasswordRequest.Companion")))
@interface Zkbrain_parserChangePasswordRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserChangePasswordRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ClientTokenRequest")))
@interface Zkbrain_parserClientTokenRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserClientTokenRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *clientId __attribute__((swift_name("clientId")));
@property (readonly) NSString *clientKey __attribute__((swift_name("clientKey")));
@property (readonly) NSString *clientSecret __attribute__((swift_name("clientSecret")));
- (instancetype)initWithClientId:(NSString *)clientId clientKey:(NSString *)clientKey clientSecret:(NSString *)clientSecret __attribute__((swift_name("init(clientId:clientKey:clientSecret:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserClientTokenRequest *)doCopyClientId:(NSString *)clientId clientKey:(NSString *)clientKey clientSecret:(NSString *)clientSecret __attribute__((swift_name("doCopy(clientId:clientKey:clientSecret:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ClientTokenRequest.Companion")))
@interface Zkbrain_parserClientTokenRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserClientTokenRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 5.2.3 创建/提交异步基线处理请求 (POST /api/v1/baseline)
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("CreateBaselineRequest")))
@interface Zkbrain_parserCreateBaselineRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserCreateBaselineRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString * _Nullable deviceModel __attribute__((swift_name("deviceModel")));
@property (readonly) NSString * _Nullable fileKey __attribute__((swift_name("fileKey")));
@property (readonly) NSString * _Nullable sdkVersion __attribute__((swift_name("sdkVersion")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithUserId:(NSString *)userId fileKey:(NSString * _Nullable)fileKey deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString * _Nullable)sdkVersion __attribute__((swift_name("init(userId:fileKey:deviceModel:sdkVersion:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserCreateBaselineRequest *)doCopyUserId:(NSString *)userId fileKey:(NSString * _Nullable)fileKey deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString * _Nullable)sdkVersion __attribute__((swift_name("doCopy(userId:fileKey:deviceModel:sdkVersion:)")));

/**
 * 5.2.3 创建/提交异步基线处理请求 (POST /api/v1/baseline)
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 5.2.3 创建/提交异步基线处理请求 (POST /api/v1/baseline)
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 5.2.3 创建/提交异步基线处理请求 (POST /api/v1/baseline)
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 5.2.3 创建/提交异步基线处理请求 (POST /api/v1/baseline)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("CreateBaselineRequest.Companion")))
@interface Zkbrain_parserCreateBaselineRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserCreateBaselineRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 5.2.3 创建/提交异步基线处理请求 (POST /api/v1/baseline)
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 5.2.3 创建/提交异步基线处理请求 (POST /api/v1/baseline)
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DeviceRequest")))
@interface Zkbrain_parserDeviceRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserDeviceRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString * _Nullable deviceModel __attribute__((swift_name("deviceModel")));
@property (readonly) NSString * _Nullable firmwareVersion __attribute__((swift_name("firmwareVersion")));
@property (readonly) NSString * _Nullable id __attribute__((swift_name("id")));
@property (readonly) NSString * _Nullable macAddress __attribute__((swift_name("macAddress")));
@property (readonly) NSString * _Nullable name __attribute__((swift_name("name")));
@property (readonly) NSString * _Nullable pairTime __attribute__((swift_name("pairTime")));
@property (readonly) NSString *sn __attribute__((swift_name("sn")));
@property (readonly) Zkbrain_parserInt * _Nullable type __attribute__((swift_name("type")));
@property (readonly) NSString * _Nullable updateTime __attribute__((swift_name("updateTime")));
@property (readonly) NSString * _Nullable upgradeTime __attribute__((swift_name("upgradeTime")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithId:(NSString * _Nullable)id macAddress:(NSString * _Nullable)macAddress name:(NSString * _Nullable)name type:(Zkbrain_parserInt * _Nullable)type firmwareVersion:(NSString * _Nullable)firmwareVersion deviceModel:(NSString * _Nullable)deviceModel sn:(NSString *)sn userId:(NSString *)userId pairTime:(NSString * _Nullable)pairTime upgradeTime:(NSString * _Nullable)upgradeTime updateTime:(NSString * _Nullable)updateTime __attribute__((swift_name("init(id:macAddress:name:type:firmwareVersion:deviceModel:sn:userId:pairTime:upgradeTime:updateTime:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserDeviceRequest *)doCopyId:(NSString * _Nullable)id macAddress:(NSString * _Nullable)macAddress name:(NSString * _Nullable)name type:(Zkbrain_parserInt * _Nullable)type firmwareVersion:(NSString * _Nullable)firmwareVersion deviceModel:(NSString * _Nullable)deviceModel sn:(NSString *)sn userId:(NSString *)userId pairTime:(NSString * _Nullable)pairTime upgradeTime:(NSString * _Nullable)upgradeTime updateTime:(NSString * _Nullable)updateTime __attribute__((swift_name("doCopy(id:macAddress:name:type:firmwareVersion:deviceModel:sn:userId:pairTime:upgradeTime:updateTime:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DeviceRequest.Companion")))
@interface Zkbrain_parserDeviceRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserDeviceRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DeviceResponseData")))
@interface Zkbrain_parserDeviceResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserDeviceResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString * _Nullable deviceModel __attribute__((swift_name("deviceModel")));
@property (readonly) NSString * _Nullable firmwareVersion __attribute__((swift_name("firmwareVersion")));
@property (readonly) NSString *id __attribute__((swift_name("id")));
@property (readonly) NSString * _Nullable macAddress __attribute__((swift_name("macAddress")));
@property (readonly) NSString * _Nullable name __attribute__((swift_name("name")));
@property (readonly) NSString * _Nullable pairTime __attribute__((swift_name("pairTime")));
@property (readonly) NSString * _Nullable sdkSecret __attribute__((swift_name("sdkSecret")));
@property (readonly) NSString * _Nullable sn __attribute__((swift_name("sn")));
@property (readonly) NSString * _Nullable tenantId __attribute__((swift_name("tenantId")));
@property (readonly) Zkbrain_parserInt * _Nullable type __attribute__((swift_name("type")));
@property (readonly) NSString * _Nullable updateTime __attribute__((swift_name("updateTime")));
@property (readonly) NSString * _Nullable upgradeTime __attribute__((swift_name("upgradeTime")));
@property (readonly) NSString * _Nullable userId __attribute__((swift_name("userId")));
- (instancetype)initWithId:(NSString *)id pairTime:(NSString * _Nullable)pairTime upgradeTime:(NSString * _Nullable)upgradeTime macAddress:(NSString * _Nullable)macAddress name:(NSString * _Nullable)name type:(Zkbrain_parserInt * _Nullable)type firmwareVersion:(NSString * _Nullable)firmwareVersion deviceModel:(NSString * _Nullable)deviceModel sn:(NSString * _Nullable)sn updateTime:(NSString * _Nullable)updateTime userId:(NSString * _Nullable)userId sdkSecret:(NSString * _Nullable)sdkSecret tenantId:(NSString * _Nullable)tenantId __attribute__((swift_name("init(id:pairTime:upgradeTime:macAddress:name:type:firmwareVersion:deviceModel:sn:updateTime:userId:sdkSecret:tenantId:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserDeviceResponseData *)doCopyId:(NSString *)id pairTime:(NSString * _Nullable)pairTime upgradeTime:(NSString * _Nullable)upgradeTime macAddress:(NSString * _Nullable)macAddress name:(NSString * _Nullable)name type:(Zkbrain_parserInt * _Nullable)type firmwareVersion:(NSString * _Nullable)firmwareVersion deviceModel:(NSString * _Nullable)deviceModel sn:(NSString * _Nullable)sn updateTime:(NSString * _Nullable)updateTime userId:(NSString * _Nullable)userId sdkSecret:(NSString * _Nullable)sdkSecret tenantId:(NSString * _Nullable)tenantId __attribute__((swift_name("doCopy(id:pairTime:upgradeTime:macAddress:name:type:firmwareVersion:deviceModel:sn:updateTime:userId:sdkSecret:tenantId:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DeviceResponseData.Companion")))
@interface Zkbrain_parserDeviceResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserDeviceResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DeviceSyncResponseData")))
@interface Zkbrain_parserDeviceSyncResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserDeviceSyncResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *message __attribute__((swift_name("message")));
@property (readonly) int32_t synced_count __attribute__((swift_name("synced_count")));
- (instancetype)initWithSynced_count:(int32_t)synced_count message:(NSString *)message __attribute__((swift_name("init(synced_count:message:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserDeviceSyncResponseData *)doCopySynced_count:(int32_t)synced_count message:(NSString *)message __attribute__((swift_name("doCopy(synced_count:message:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DeviceSyncResponseData.Companion")))
@interface Zkbrain_parserDeviceSyncResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserDeviceSyncResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("InitSessionRequest")))
@interface Zkbrain_parserInitSessionRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserInitSessionRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *fileName __attribute__((swift_name("fileName")));
@property (readonly) NSString * _Nullable fileSignature __attribute__((swift_name("fileSignature")));
@property (readonly) NSString *filename __attribute__((swift_name("filename")));
@property (readonly) NSString * _Nullable sn __attribute__((swift_name("sn")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithUserId:(NSString *)userId filename:(NSString *)filename sn:(NSString *)sn __attribute__((swift_name("init(userId:filename:sn:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithUserId:(NSString *)userId fileName:(NSString *)fileName filename:(NSString *)filename sn:(NSString * _Nullable)sn fileSignature:(NSString * _Nullable)fileSignature __attribute__((swift_name("init(userId:fileName:filename:sn:fileSignature:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserInitSessionRequest *)doCopyUserId:(NSString *)userId fileName:(NSString *)fileName filename:(NSString *)filename sn:(NSString * _Nullable)sn fileSignature:(NSString * _Nullable)fileSignature __attribute__((swift_name("doCopy(userId:fileName:filename:sn:fileSignature:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("InitSessionRequest.Companion")))
@interface Zkbrain_parserInitSessionRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserInitSessionRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("InitSessionResponseData")))
@interface Zkbrain_parserInitSessionResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserInitSessionResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) Zkbrain_parserPresignedInfoData *presignedInfo __attribute__((swift_name("presignedInfo")));
@property (readonly) NSString * _Nullable sdkSecret __attribute__((swift_name("sdkSecret")));
@property (readonly) NSString *sessionId __attribute__((swift_name("sessionId")));
@property (readonly) NSString * _Nullable sn __attribute__((swift_name("sn")));
@property (readonly) int32_t status __attribute__((swift_name("status")));
@property (readonly) NSString * _Nullable userId __attribute__((swift_name("userId")));
- (instancetype)initWithUserId:(NSString * _Nullable)userId presignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo sessionId:(NSString *)sessionId status:(int32_t)status sn:(NSString * _Nullable)sn sdkSecret:(NSString * _Nullable)sdkSecret __attribute__((swift_name("init(userId:presignedInfo:sessionId:status:sn:sdkSecret:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserInitSessionResponseData *)doCopyUserId:(NSString * _Nullable)userId presignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo sessionId:(NSString *)sessionId status:(int32_t)status sn:(NSString * _Nullable)sn sdkSecret:(NSString * _Nullable)sdkSecret __attribute__((swift_name("doCopy(userId:presignedInfo:sessionId:status:sn:sdkSecret:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("InitSessionResponseData.Companion")))
@interface Zkbrain_parserInitSessionResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserInitSessionResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileInitSessionRequest")))
@interface Zkbrain_parserMobileInitSessionRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserMobileInitSessionRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *filename __attribute__((swift_name("filename")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithUserId:(NSString *)userId filename:(NSString *)filename __attribute__((swift_name("init(userId:filename:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserMobileInitSessionRequest *)doCopyUserId:(NSString *)userId filename:(NSString *)filename __attribute__((swift_name("doCopy(userId:filename:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileInitSessionRequest.Companion")))
@interface Zkbrain_parserMobileInitSessionRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserMobileInitSessionRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileLoginRequest")))
@interface Zkbrain_parserMobileLoginRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserMobileLoginRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *email __attribute__((swift_name("email")));
@property (readonly) NSString *password __attribute__((swift_name("password")));
- (instancetype)initWithEmail:(NSString *)email password:(NSString *)password __attribute__((swift_name("init(email:password:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserMobileLoginRequest *)doCopyEmail:(NSString *)email password:(NSString *)password __attribute__((swift_name("doCopy(email:password:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileLoginRequest.Companion")))
@interface Zkbrain_parserMobileLoginRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserMobileLoginRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileLoginResponse")))
@interface Zkbrain_parserMobileLoginResponse : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserMobileLoginResponseCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *access_token __attribute__((swift_name("access_token")));
@property (readonly) int32_t expires_in __attribute__((swift_name("expires_in")));
@property (readonly) NSString *token_type __attribute__((swift_name("token_type")));
@property (readonly) Zkbrain_parserMobileUserAccount *user __attribute__((swift_name("user")));
- (instancetype)initWithAccess_token:(NSString *)access_token token_type:(NSString *)token_type expires_in:(int32_t)expires_in user:(Zkbrain_parserMobileUserAccount *)user __attribute__((swift_name("init(access_token:token_type:expires_in:user:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserMobileLoginResponse *)doCopyAccess_token:(NSString *)access_token token_type:(NSString *)token_type expires_in:(int32_t)expires_in user:(Zkbrain_parserMobileUserAccount *)user __attribute__((swift_name("doCopy(access_token:token_type:expires_in:user:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileLoginResponse.Companion")))
@interface Zkbrain_parserMobileLoginResponseCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserMobileLoginResponseCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 个人版 APK / 移动端 (C端) 专属数据模型契约
 * 遵循移动端标准开放接口规范
 * - 默认运行端口: 4173 (https://brainscape.zktecoiot.com:4173/api/v1)
 * - 纯 Bearer 鉴权，无需 HMAC-SHA256 签名，无 ClientKey/ClientSecret 概念
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileRegisterRequest")))
@interface Zkbrain_parserMobileRegisterRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserMobileRegisterRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *email __attribute__((swift_name("email")));
@property (readonly) NSString * _Nullable name __attribute__((swift_name("name")));
@property (readonly) NSString *password __attribute__((swift_name("password")));
- (instancetype)initWithEmail:(NSString *)email password:(NSString *)password name:(NSString * _Nullable)name __attribute__((swift_name("init(email:password:name:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserMobileRegisterRequest *)doCopyEmail:(NSString *)email password:(NSString *)password name:(NSString * _Nullable)name __attribute__((swift_name("doCopy(email:password:name:)")));

/**
 * 个人版 APK / 移动端 (C端) 专属数据模型契约
 * 遵循移动端标准开放接口规范
 * - 默认运行端口: 4173 (https://brainscape.zktecoiot.com:4173/api/v1)
 * - 纯 Bearer 鉴权，无需 HMAC-SHA256 签名，无 ClientKey/ClientSecret 概念
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 个人版 APK / 移动端 (C端) 专属数据模型契约
 * 遵循移动端标准开放接口规范
 * - 默认运行端口: 4173 (https://brainscape.zktecoiot.com:4173/api/v1)
 * - 纯 Bearer 鉴权，无需 HMAC-SHA256 签名，无 ClientKey/ClientSecret 概念
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 个人版 APK / 移动端 (C端) 专属数据模型契约
 * 遵循移动端标准开放接口规范
 * - 默认运行端口: 4173 (https://brainscape.zktecoiot.com:4173/api/v1)
 * - 纯 Bearer 鉴权，无需 HMAC-SHA256 签名，无 ClientKey/ClientSecret 概念
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 个人版 APK / 移动端 (C端) 专属数据模型契约
 * 遵循移动端标准开放接口规范
 * - 默认运行端口: 4173 (https://brainscape.zktecoiot.com:4173/api/v1)
 * - 纯 Bearer 鉴权，无需 HMAC-SHA256 签名，无 ClientKey/ClientSecret 概念
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileRegisterRequest.Companion")))
@interface Zkbrain_parserMobileRegisterRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserMobileRegisterRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 个人版 APK / 移动端 (C端) 专属数据模型契约
 * 遵循移动端标准开放接口规范
 * - 默认运行端口: 4173 (https://brainscape.zktecoiot.com:4173/api/v1)
 * - 纯 Bearer 鉴权，无需 HMAC-SHA256 签名，无 ClientKey/ClientSecret 概念
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 个人版 APK / 移动端 (C端) 专属数据模型契约
 * 遵循移动端标准开放接口规范
 * - 默认运行端口: 4173 (https://brainscape.zktecoiot.com:4173/api/v1)
 * - 纯 Bearer 鉴权，无需 HMAC-SHA256 签名，无 ClientKey/ClientSecret 概念
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileRegisterResponse")))
@interface Zkbrain_parserMobileRegisterResponse : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserMobileRegisterResponseCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *access_token __attribute__((swift_name("access_token")));
@property (readonly) NSString *email __attribute__((swift_name("email")));
@property (readonly) int32_t expires_in __attribute__((swift_name("expires_in")));
@property (readonly) NSString *id __attribute__((swift_name("id")));
@property (readonly) NSString *name __attribute__((swift_name("name")));
@property (readonly) NSString *role __attribute__((swift_name("role")));
@property (readonly) NSString *token_type __attribute__((swift_name("token_type")));
- (instancetype)initWithId:(NSString *)id email:(NSString *)email name:(NSString *)name role:(NSString *)role access_token:(NSString *)access_token token_type:(NSString *)token_type expires_in:(int32_t)expires_in __attribute__((swift_name("init(id:email:name:role:access_token:token_type:expires_in:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserMobileRegisterResponse *)doCopyId:(NSString *)id email:(NSString *)email name:(NSString *)name role:(NSString *)role access_token:(NSString *)access_token token_type:(NSString *)token_type expires_in:(int32_t)expires_in __attribute__((swift_name("doCopy(id:email:name:role:access_token:token_type:expires_in:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileRegisterResponse.Companion")))
@interface Zkbrain_parserMobileRegisterResponseCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserMobileRegisterResponseCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileUserAccount")))
@interface Zkbrain_parserMobileUserAccount : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserMobileUserAccountCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) BOOL disabled __attribute__((swift_name("disabled")));
@property (readonly) NSString *email __attribute__((swift_name("email")));
@property (readonly) NSString *id __attribute__((swift_name("id")));
@property (readonly) NSString *name __attribute__((swift_name("name")));
@property (readonly) NSString *role __attribute__((swift_name("role")));
- (instancetype)initWithId:(NSString *)id email:(NSString *)email name:(NSString *)name role:(NSString *)role disabled:(BOOL)disabled __attribute__((swift_name("init(id:email:name:role:disabled:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserMobileUserAccount *)doCopyId:(NSString *)id email:(NSString *)email name:(NSString *)name role:(NSString *)role disabled:(BOOL)disabled __attribute__((swift_name("doCopy(id:email:name:role:disabled:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MobileUserAccount.Companion")))
@interface Zkbrain_parserMobileUserAccountCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserMobileUserAccountCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("PaginatedDeviceResponseData")))
@interface Zkbrain_parserPaginatedDeviceResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserPaginatedDeviceResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSArray<Zkbrain_parserDeviceResponseData *> *data __attribute__((swift_name("data")));
@property (readonly) int32_t page __attribute__((swift_name("page")));
@property (readonly) int32_t pageSize __attribute__((swift_name("pageSize")));
@property (readonly) int32_t total __attribute__((swift_name("total")));
- (instancetype)initWithTotal:(int32_t)total page:(int32_t)page pageSize:(int32_t)pageSize data:(NSArray<Zkbrain_parserDeviceResponseData *> *)data __attribute__((swift_name("init(total:page:pageSize:data:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserPaginatedDeviceResponseData *)doCopyTotal:(int32_t)total page:(int32_t)page pageSize:(int32_t)pageSize data:(NSArray<Zkbrain_parserDeviceResponseData *> *)data __attribute__((swift_name("doCopy(total:page:pageSize:data:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("PaginatedDeviceResponseData.Companion")))
@interface Zkbrain_parserPaginatedDeviceResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserPaginatedDeviceResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("PaginatedSessionResponseData")))
@interface Zkbrain_parserPaginatedSessionResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserPaginatedSessionResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSArray<Zkbrain_parserSessionDetailResponseData *> *data __attribute__((swift_name("data")));
@property (readonly) int32_t page __attribute__((swift_name("page")));
@property (readonly) int32_t pageSize __attribute__((swift_name("pageSize")));
@property (readonly) int32_t total __attribute__((swift_name("total")));
- (instancetype)initWithTotal:(int32_t)total page:(int32_t)page pageSize:(int32_t)pageSize data:(NSArray<Zkbrain_parserSessionDetailResponseData *> *)data __attribute__((swift_name("init(total:page:pageSize:data:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserPaginatedSessionResponseData *)doCopyTotal:(int32_t)total page:(int32_t)page pageSize:(int32_t)pageSize data:(NSArray<Zkbrain_parserSessionDetailResponseData *> *)data __attribute__((swift_name("doCopy(total:page:pageSize:data:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("PaginatedSessionResponseData.Companion")))
@interface Zkbrain_parserPaginatedSessionResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserPaginatedSessionResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("PresignedInfoData")))
@interface Zkbrain_parserPresignedInfoData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserPresignedInfoDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSDictionary<NSString *, NSString *> *fields __attribute__((swift_name("fields")));
@property (readonly) NSString *url __attribute__((swift_name("url")));
- (instancetype)initWithUrl:(NSString *)url fields:(NSDictionary<NSString *, NSString *> *)fields __attribute__((swift_name("init(url:fields:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserPresignedInfoData *)doCopyUrl:(NSString *)url fields:(NSDictionary<NSString *, NSString *> *)fields __attribute__((swift_name("doCopy(url:fields:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("PresignedInfoData.Companion")))
@interface Zkbrain_parserPresignedInfoDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserPresignedInfoDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 通用无类型响应外壳 (用于两段式防御性解析，彻底防止服务端在错误时返回空对象 {} 引发反序列化崩溃；兼容 404 detail 格式)
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RawBrainscapeResponse")))
@interface Zkbrain_parserRawBrainscapeResponse : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserRawBrainscapeResponseCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *code __attribute__((swift_name("code")));
@property (readonly) Zkbrain_parserKotlinx_serialization_jsonJsonElement * _Nullable data __attribute__((swift_name("data")));
@property (readonly) NSString * _Nullable detail __attribute__((swift_name("detail")));
@property (readonly) NSString *message __attribute__((swift_name("message")));
- (instancetype)initWithCode:(NSString *)code message:(NSString *)message data:(Zkbrain_parserKotlinx_serialization_jsonJsonElement * _Nullable)data detail:(NSString * _Nullable)detail __attribute__((swift_name("init(code:message:data:detail:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserRawBrainscapeResponse *)doCopyCode:(NSString *)code message:(NSString *)message data:(Zkbrain_parserKotlinx_serialization_jsonJsonElement * _Nullable)data detail:(NSString * _Nullable)detail __attribute__((swift_name("doCopy(code:message:data:detail:)")));

/**
 * 通用无类型响应外壳 (用于两段式防御性解析，彻底防止服务端在错误时返回空对象 {} 引发反序列化崩溃；兼容 404 detail 格式)
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 通用无类型响应外壳 (用于两段式防御性解析，彻底防止服务端在错误时返回空对象 {} 引发反序列化崩溃；兼容 404 detail 格式)
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 通用无类型响应外壳 (用于两段式防御性解析，彻底防止服务端在错误时返回空对象 {} 引发反序列化崩溃；兼容 404 detail 格式)
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 通用无类型响应外壳 (用于两段式防御性解析，彻底防止服务端在错误时返回空对象 {} 引发反序列化崩溃；兼容 404 detail 格式)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RawBrainscapeResponse.Companion")))
@interface Zkbrain_parserRawBrainscapeResponseCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserRawBrainscapeResponseCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 通用无类型响应外壳 (用于两段式防御性解析，彻底防止服务端在错误时返回空对象 {} 引发反序列化崩溃；兼容 404 detail 格式)
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 通用无类型响应外壳 (用于两段式防御性解析，彻底防止服务端在错误时返回空对象 {} 引发反序列化崩溃；兼容 404 detail 格式)
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/** 5.3.6 获取报告下载预签名响应 (GET /api/v1/session/{sessionId}/report-presign)
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ReportPresignResponseData")))
@interface Zkbrain_parserReportPresignResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserReportPresignResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString * _Nullable metricsDownloadUrl __attribute__((swift_name("metricsDownloadUrl")));
@property (readonly) NSString * _Nullable reportDownloadUrl __attribute__((swift_name("reportDownloadUrl")));
@property (readonly) NSString *sessionId __attribute__((swift_name("sessionId")));
@property (readonly) int32_t status __attribute__((swift_name("status")));
- (instancetype)initWithSessionId:(NSString *)sessionId status:(int32_t)status metricsDownloadUrl:(NSString * _Nullable)metricsDownloadUrl reportDownloadUrl:(NSString * _Nullable)reportDownloadUrl __attribute__((swift_name("init(sessionId:status:metricsDownloadUrl:reportDownloadUrl:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserReportPresignResponseData *)doCopySessionId:(NSString *)sessionId status:(int32_t)status metricsDownloadUrl:(NSString * _Nullable)metricsDownloadUrl reportDownloadUrl:(NSString * _Nullable)reportDownloadUrl __attribute__((swift_name("doCopy(sessionId:status:metricsDownloadUrl:reportDownloadUrl:)")));

/** 5.3.6 获取报告下载预签名响应 (GET /api/v1/session/{sessionId}/report-presign) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 5.3.6 获取报告下载预签名响应 (GET /api/v1/session/{sessionId}/report-presign) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 5.3.6 获取报告下载预签名响应 (GET /api/v1/session/{sessionId}/report-presign) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 5.3.6 获取报告下载预签名响应 (GET /api/v1/session/{sessionId}/report-presign) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ReportPresignResponseData.Companion")))
@interface Zkbrain_parserReportPresignResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserReportPresignResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/** 5.3.6 获取报告下载预签名响应 (GET /api/v1/session/{sessionId}/report-presign) */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/** 5.3.6 获取报告下载预签名响应 (GET /api/v1/session/{sessionId}/report-presign) */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SessionDetailResponseData")))
@interface Zkbrain_parserSessionDetailResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserSessionDetailResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString * _Nullable clientId __attribute__((swift_name("clientId")));
@property (readonly) NSString * _Nullable clientKey __attribute__((swift_name("clientKey")));
@property (readonly) NSString * _Nullable createTime __attribute__((swift_name("createTime")));
@property (readonly) NSString *displaySessionId __attribute__((swift_name("displaySessionId")));
@property (readonly) Zkbrain_parserInt * _Nullable effectiveLen __attribute__((swift_name("effectiveLen")));
@property (readonly) NSString * _Nullable endTime __attribute__((swift_name("endTime")));
@property (readonly) NSString * _Nullable error __attribute__((swift_name("error")));
@property (readonly) NSString *id __attribute__((swift_name("id")));
@property (readonly) NSString * _Nullable metricsDownloadUrl __attribute__((swift_name("metricsDownloadUrl")));
@property (readonly) NSString * _Nullable reportDownloadUrl __attribute__((swift_name("reportDownloadUrl")));
@property (readonly) NSString * _Nullable scene __attribute__((swift_name("scene")));
@property (readonly) NSString * _Nullable sessionId __attribute__((swift_name("sessionId")));
@property (readonly) Zkbrain_parserInt * _Nullable sessionLen __attribute__((swift_name("sessionLen")));
@property (readonly) NSString * _Nullable sn __attribute__((swift_name("sn")));
@property (readonly) NSString * _Nullable startTime __attribute__((swift_name("startTime")));
@property (readonly) int32_t status __attribute__((swift_name("status")));
@property (readonly) NSString * _Nullable taskType __attribute__((swift_name("taskType")));
@property (readonly) NSString * _Nullable tenantId __attribute__((swift_name("tenantId")));
@property (readonly) NSString * _Nullable userId __attribute__((swift_name("userId")));
- (instancetype)initWithId:(NSString *)id sessionId:(NSString * _Nullable)sessionId createTime:(NSString * _Nullable)createTime sessionLen:(Zkbrain_parserInt * _Nullable)sessionLen effectiveLen:(Zkbrain_parserInt * _Nullable)effectiveLen endTime:(NSString * _Nullable)endTime userId:(NSString * _Nullable)userId startTime:(NSString * _Nullable)startTime sn:(NSString * _Nullable)sn tenantId:(NSString * _Nullable)tenantId clientKey:(NSString * _Nullable)clientKey clientId:(NSString * _Nullable)clientId metricsDownloadUrl:(NSString * _Nullable)metricsDownloadUrl reportDownloadUrl:(NSString * _Nullable)reportDownloadUrl status:(int32_t)status error:(NSString * _Nullable)error scene:(NSString * _Nullable)scene taskType:(NSString * _Nullable)taskType __attribute__((swift_name("init(id:sessionId:createTime:sessionLen:effectiveLen:endTime:userId:startTime:sn:tenantId:clientKey:clientId:metricsDownloadUrl:reportDownloadUrl:status:error:scene:taskType:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserSessionDetailResponseData *)doCopyId:(NSString *)id sessionId:(NSString * _Nullable)sessionId createTime:(NSString * _Nullable)createTime sessionLen:(Zkbrain_parserInt * _Nullable)sessionLen effectiveLen:(Zkbrain_parserInt * _Nullable)effectiveLen endTime:(NSString * _Nullable)endTime userId:(NSString * _Nullable)userId startTime:(NSString * _Nullable)startTime sn:(NSString * _Nullable)sn tenantId:(NSString * _Nullable)tenantId clientKey:(NSString * _Nullable)clientKey clientId:(NSString * _Nullable)clientId metricsDownloadUrl:(NSString * _Nullable)metricsDownloadUrl reportDownloadUrl:(NSString * _Nullable)reportDownloadUrl status:(int32_t)status error:(NSString * _Nullable)error scene:(NSString * _Nullable)scene taskType:(NSString * _Nullable)taskType __attribute__((swift_name("doCopy(id:sessionId:createTime:sessionLen:effectiveLen:endTime:userId:startTime:sn:tenantId:clientKey:clientId:metricsDownloadUrl:reportDownloadUrl:status:error:scene:taskType:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SessionDetailResponseData.Companion")))
@interface Zkbrain_parserSessionDetailResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserSessionDetailResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("StartSessionResponseData")))
@interface Zkbrain_parserStartSessionResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserStartSessionResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *id __attribute__((swift_name("id")));
@property (readonly) int32_t status __attribute__((swift_name("status")));
- (instancetype)initWithId:(NSString *)id status:(int32_t)status __attribute__((swift_name("init(id:status:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserStartSessionResponseData *)doCopyId:(NSString *)id status:(int32_t)status __attribute__((swift_name("doCopy(id:status:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("StartSessionResponseData.Companion")))
@interface Zkbrain_parserStartSessionResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserStartSessionResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("TokenResponseData")))
@interface Zkbrain_parserTokenResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserTokenResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString * _Nullable access_token __attribute__((swift_name("access_token")));
@property (readonly) int32_t actualExpiresIn __attribute__((swift_name("actualExpiresIn")));
@property (readonly) NSString *actualToken __attribute__((swift_name("actualToken")));
@property (readonly) NSString * _Nullable apiToken __attribute__((swift_name("apiToken")));
@property (readonly) NSString * _Nullable clientId __attribute__((swift_name("clientId")));
@property (readonly) NSString * _Nullable clientKey __attribute__((swift_name("clientKey")));
@property (readonly) NSString * _Nullable expiredAt __attribute__((swift_name("expiredAt")));
@property (readonly) int32_t expiresIn __attribute__((swift_name("expiresIn")));
@property (readonly) int32_t expires_in __attribute__((swift_name("expires_in")));
@property (readonly) NSString *signatureSecret __attribute__((swift_name("signatureSecret")));
@property (readonly) NSString * _Nullable token __attribute__((swift_name("token")));
- (instancetype)initWithToken:(NSString * _Nullable)token apiToken:(NSString * _Nullable)apiToken access_token:(NSString * _Nullable)access_token clientKey:(NSString * _Nullable)clientKey clientId:(NSString * _Nullable)clientId expiresIn:(int32_t)expiresIn expires_in:(int32_t)expires_in expiredAt:(NSString * _Nullable)expiredAt signatureSecret:(NSString *)signatureSecret __attribute__((swift_name("init(token:apiToken:access_token:clientKey:clientId:expiresIn:expires_in:expiredAt:signatureSecret:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserTokenResponseData *)doCopyToken:(NSString * _Nullable)token apiToken:(NSString * _Nullable)apiToken access_token:(NSString * _Nullable)access_token clientKey:(NSString * _Nullable)clientKey clientId:(NSString * _Nullable)clientId expiresIn:(int32_t)expiresIn expires_in:(int32_t)expires_in expiredAt:(NSString * _Nullable)expiredAt signatureSecret:(NSString *)signatureSecret __attribute__((swift_name("doCopy(token:apiToken:access_token:clientKey:clientId:expiresIn:expires_in:expiredAt:signatureSecret:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));

/** 统一获取有效时长 (秒) */

/** 统一获取真实可用的 API Token (兼容企业版 apiToken/token 与个人版 access_token) */
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("TokenResponseData.Companion")))
@interface Zkbrain_parserTokenResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserTokenResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("UpdateProfileRequest")))
@interface Zkbrain_parserUpdateProfileRequest : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserUpdateProfileRequestCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *name __attribute__((swift_name("name")));
- (instancetype)initWithName:(NSString *)name __attribute__((swift_name("init(name:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserUpdateProfileRequest *)doCopyName:(NSString *)name __attribute__((swift_name("doCopy(name:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("UpdateProfileRequest.Companion")))
@interface Zkbrain_parserUpdateProfileRequestCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserUpdateProfileRequestCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 5.2.4 & 5.2.5 用户基线详情响应 (UserBaselineResponse)
 * status: 0=未绑定、1=禁用、2=启用
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("UserBaselineResponseData")))
@interface Zkbrain_parserUserBaselineResponseData : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserUserBaselineResponseDataCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString * _Nullable createdAt __attribute__((swift_name("createdAt")));
@property (readonly) NSString * _Nullable deviceModel __attribute__((swift_name("deviceModel")));
@property (readonly) NSString * _Nullable fileKey __attribute__((swift_name("fileKey")));
@property (readonly) int64_t id __attribute__((swift_name("id")));
@property (readonly) NSString * _Nullable sdkVersion __attribute__((swift_name("sdkVersion")));
@property (readonly) int32_t status __attribute__((swift_name("status")));
@property (readonly) NSString * _Nullable updatedAt __attribute__((swift_name("updatedAt")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithId:(int64_t)id userId:(NSString *)userId deviceModel:(NSString * _Nullable)deviceModel createdAt:(NSString * _Nullable)createdAt updatedAt:(NSString * _Nullable)updatedAt fileKey:(NSString * _Nullable)fileKey sdkVersion:(NSString * _Nullable)sdkVersion status:(int32_t)status __attribute__((swift_name("init(id:userId:deviceModel:createdAt:updatedAt:fileKey:sdkVersion:status:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserUserBaselineResponseData *)doCopyId:(int64_t)id userId:(NSString *)userId deviceModel:(NSString * _Nullable)deviceModel createdAt:(NSString * _Nullable)createdAt updatedAt:(NSString * _Nullable)updatedAt fileKey:(NSString * _Nullable)fileKey sdkVersion:(NSString * _Nullable)sdkVersion status:(int32_t)status __attribute__((swift_name("doCopy(id:userId:deviceModel:createdAt:updatedAt:fileKey:sdkVersion:status:)")));

/**
 * 5.2.4 & 5.2.5 用户基线详情响应 (UserBaselineResponse)
 * status: 0=未绑定、1=禁用、2=启用
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 5.2.4 & 5.2.5 用户基线详情响应 (UserBaselineResponse)
 * status: 0=未绑定、1=禁用、2=启用
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 5.2.4 & 5.2.5 用户基线详情响应 (UserBaselineResponse)
 * status: 0=未绑定、1=禁用、2=启用
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 5.2.4 & 5.2.5 用户基线详情响应 (UserBaselineResponse)
 * status: 0=未绑定、1=禁用、2=启用
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("UserBaselineResponseData.Companion")))
@interface Zkbrain_parserUserBaselineResponseDataCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserUserBaselineResponseDataCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 5.2.4 & 5.2.5 用户基线详情响应 (UserBaselineResponse)
 * status: 0=未绑定、1=禁用、2=启用
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 5.2.4 & 5.2.5 用户基线详情响应 (UserBaselineResponse)
 * status: 0=未绑定、1=禁用、2=启用
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 脑电八频段数据实体 (EEG Power)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BrainWaves")))
@interface Zkbrain_parserBrainWaves : Zkbrain_parserBase
@property (readonly) int32_t delta __attribute__((swift_name("delta")));
@property (readonly) int32_t highAlpha __attribute__((swift_name("highAlpha")));
@property (readonly) int32_t highBeta __attribute__((swift_name("highBeta")));
@property (readonly) int32_t lowAlpha __attribute__((swift_name("lowAlpha")));
@property (readonly) int32_t lowBeta __attribute__((swift_name("lowBeta")));
@property (readonly) int32_t lowGamma __attribute__((swift_name("lowGamma")));
@property (readonly) int32_t middleGamma __attribute__((swift_name("middleGamma")));
@property (readonly) int32_t theta __attribute__((swift_name("theta")));
- (instancetype)initWithDelta:(int32_t)delta theta:(int32_t)theta lowAlpha:(int32_t)lowAlpha highAlpha:(int32_t)highAlpha lowBeta:(int32_t)lowBeta highBeta:(int32_t)highBeta lowGamma:(int32_t)lowGamma middleGamma:(int32_t)middleGamma __attribute__((swift_name("init(delta:theta:lowAlpha:highAlpha:lowBeta:highBeta:lowGamma:middleGamma:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBrainWaves *)doCopyDelta:(int32_t)delta theta:(int32_t)theta lowAlpha:(int32_t)lowAlpha highAlpha:(int32_t)highAlpha lowBeta:(int32_t)lowBeta highBeta:(int32_t)highBeta lowGamma:(int32_t)lowGamma middleGamma:(int32_t)middleGamma __attribute__((swift_name("doCopy(delta:theta:lowAlpha:highAlpha:lowBeta:highBeta:lowGamma:middleGamma:)")));

/**
 * 脑电八频段数据实体 (EEG Power)
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 脑电八频段数据实体 (EEG Power)
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 脑电八频段数据实体 (EEG Power)
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((swift_name("KotlinComparable")))
@protocol Zkbrain_parserKotlinComparable
@required
- (int32_t)compareToOther:(id _Nullable)other __attribute__((swift_name("compareTo(other:)")));
@end

__attribute__((swift_name("KotlinEnum")))
@interface Zkbrain_parserKotlinEnum<E> : Zkbrain_parserBase <Zkbrain_parserKotlinComparable>
@property (class, readonly, getter=companion) Zkbrain_parserKotlinEnumCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *name __attribute__((swift_name("name")));
@property (readonly) int32_t ordinal __attribute__((swift_name("ordinal")));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer));
- (int32_t)compareToOther:(E)other __attribute__((swift_name("compareTo(other:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 🌟 2. 定义设备大类
 * 用于 UI 层展示不同的图标，以及连接后分发给不同的解析引擎
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DeviceCategory")))
@interface Zkbrain_parserDeviceCategory : Zkbrain_parserKotlinEnum<Zkbrain_parserDeviceCategory *>
@property (class, readonly) Zkbrain_parserDeviceCategory *zkBrainEeg __attribute__((swift_name("zkBrainEeg")));
@property (class, readonly) Zkbrain_parserDeviceCategory *smartWatch __attribute__((swift_name("smartWatch")));
@property (class, readonly) Zkbrain_parserDeviceCategory *headset __attribute__((swift_name("headset")));
@property (class, readonly) Zkbrain_parserDeviceCategory *scentMachine __attribute__((swift_name("scentMachine")));
@property (class, readonly) Zkbrain_parserDeviceCategory *other __attribute__((swift_name("other")));
@property (class, readonly) NSArray<Zkbrain_parserDeviceCategory *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 🌟 2. 定义设备大类
 * 用于 UI 层展示不同的图标，以及连接后分发给不同的解析引擎
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserDeviceCategory *> *)values __attribute__((swift_name("values()")));
@end


/**
 * 内存状态机面包屑快照条目（用于异常/崩溃可追溯现场还原）
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DiagnosticBreadcrumb")))
@interface Zkbrain_parserDiagnosticBreadcrumb : Zkbrain_parserBase
@property (readonly) NSString *category __attribute__((swift_name("category")));
@property (readonly) NSString *message __attribute__((swift_name("message")));
@property (readonly) int64_t timestampSec __attribute__((swift_name("timestampSec")));
- (instancetype)initWithTimestampSec:(int64_t)timestampSec category:(NSString *)category message:(NSString *)message __attribute__((swift_name("init(timestampSec:category:message:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserDiagnosticBreadcrumb *)doCopyTimestampSec:(int64_t)timestampSec category:(NSString *)category message:(NSString *)message __attribute__((swift_name("doCopy(timestampSec:category:message:)")));

/**
 * 内存状态机面包屑快照条目（用于异常/崩溃可追溯现场还原）
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 内存状态机面包屑快照条目（用于异常/崩溃可追溯现场还原）
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 内存状态机面包屑快照条目（用于异常/崩溃可追溯现场还原）
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * SDK 运行时自检单项结果
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DiagnosticCheckItem")))
@interface Zkbrain_parserDiagnosticCheckItem : Zkbrain_parserBase
@property (readonly) NSString *detail __attribute__((swift_name("detail")));
@property (readonly) NSString *name __attribute__((swift_name("name")));
@property (readonly) BOOL passed __attribute__((swift_name("passed")));
- (instancetype)initWithName:(NSString *)name passed:(BOOL)passed detail:(NSString *)detail __attribute__((swift_name("init(name:passed:detail:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserDiagnosticCheckItem *)doCopyName:(NSString *)name passed:(BOOL)passed detail:(NSString *)detail __attribute__((swift_name("doCopy(name:passed:detail:)")));

/**
 * SDK 运行时自检单项结果
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * SDK 运行时自检单项结果
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * SDK 运行时自检单项结果
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 空间欧拉角 / MEMS 姿态角实体类，包含 X, Y, Z 三轴姿态角分量 (Float 浮点数)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Gravity")))
@interface Zkbrain_parserGravity : Zkbrain_parserBase
@property (readonly) float x __attribute__((swift_name("x")));
@property (readonly) float y __attribute__((swift_name("y")));
@property (readonly) float z __attribute__((swift_name("z")));
- (instancetype)initWithX:(float)x y:(float)y z:(float)z __attribute__((swift_name("init(x:y:z:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserGravity *)doCopyX:(float)x y:(float)y z:(float)z __attribute__((swift_name("doCopy(x:y:z:)")));

/**
 * 空间欧拉角 / MEMS 姿态角实体类，包含 X, Y, Z 三轴姿态角分量 (Float 浮点数)
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 空间欧拉角 / MEMS 姿态角实体类，包含 X, Y, Z 三轴姿态角分量 (Float 浮点数)
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 空间欧拉角 / MEMS 姿态角实体类，包含 X, Y, Z 三轴姿态角分量 (Float 浮点数)
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MultiBrainEeg")))
@interface Zkbrain_parserMultiBrainEeg : Zkbrain_parserBase
@property (readonly) int32_t attentionLevel __attribute__((swift_name("attentionLevel")));
@property (readonly) int32_t batteryCapacity __attribute__((swift_name("batteryCapacity")));
@property (readonly) Zkbrain_parserBrainWaves *brainWaves __attribute__((swift_name("brainWaves")));
@property (readonly) int32_t grindIntensity __attribute__((swift_name("grindIntensity")));
@property (readonly) double hardwareversion __attribute__((swift_name("hardwareversion")));
@property (readonly) int32_t heartRateBPM __attribute__((swift_name("heartRateBPM")));
@property (readonly) int32_t meditationDepth __attribute__((swift_name("meditationDepth")));
@property (readonly) int32_t signal __attribute__((swift_name("signal")));
@property (readonly) float temperature __attribute__((swift_name("temperature")));
@property (readonly) int32_t userPreference __attribute__((swift_name("userPreference")));
- (instancetype)initWithBrainWaves:(Zkbrain_parserBrainWaves *)brainWaves signal:(int32_t)signal attentionLevel:(int32_t)attentionLevel meditationDepth:(int32_t)meditationDepth batteryCapacity:(int32_t)batteryCapacity heartRateBPM:(int32_t)heartRateBPM temperature:(float)temperature userPreference:(int32_t)userPreference hardwareversion:(double)hardwareversion grindIntensity:(int32_t)grindIntensity __attribute__((swift_name("init(brainWaves:signal:attentionLevel:meditationDepth:batteryCapacity:heartRateBPM:temperature:userPreference:hardwareversion:grindIntensity:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserMultiBrainEeg *)doCopyBrainWaves:(Zkbrain_parserBrainWaves *)brainWaves signal:(int32_t)signal attentionLevel:(int32_t)attentionLevel meditationDepth:(int32_t)meditationDepth batteryCapacity:(int32_t)batteryCapacity heartRateBPM:(int32_t)heartRateBPM temperature:(float)temperature userPreference:(int32_t)userPreference hardwareversion:(double)hardwareversion grindIntensity:(int32_t)grindIntensity __attribute__((swift_name("doCopy(brainWaves:signal:attentionLevel:meditationDepth:batteryCapacity:heartRateBPM:temperature:userPreference:hardwareversion:grindIntensity:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * MEMS 四元数姿态旋转数据实体类 (Quaternion)
 * q0, q1, q2, q3 已做 / 10000.0f 归一化缩放处理
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Quaternion")))
@interface Zkbrain_parserQuaternion : Zkbrain_parserBase
@property (readonly) float q0 __attribute__((swift_name("q0")));
@property (readonly) float q1 __attribute__((swift_name("q1")));
@property (readonly) float q2 __attribute__((swift_name("q2")));
@property (readonly) float q3 __attribute__((swift_name("q3")));
- (instancetype)initWithQ0:(float)q0 q1:(float)q1 q2:(float)q2 q3:(float)q3 __attribute__((swift_name("init(q0:q1:q2:q3:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserQuaternion *)doCopyQ0:(float)q0 q1:(float)q1 q2:(float)q2 q3:(float)q3 __attribute__((swift_name("doCopy(q0:q1:q2:q3:)")));

/**
 * MEMS 四元数姿态旋转数据实体类 (Quaternion)
 * q0, q1, q2, q3 已做 / 10000.0f 归一化缩放处理
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * MEMS 四元数姿态旋转数据实体类 (Quaternion)
 * q0, q1, q2, q3 已做 / 10000.0f 归一化缩放处理
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * MEMS 四元数姿态旋转数据实体类 (Quaternion)
 * q0, q1, q2, q3 已做 / 10000.0f 归一化缩放处理
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 🌟 1. 定义蓝牙传输通道
 * 用于 UI 层区分底层该用哪个连接库 (GATT 还是 SPP/Socket)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("TransportType")))
@interface Zkbrain_parserTransportType : Zkbrain_parserKotlinEnum<Zkbrain_parserTransportType *>
@property (class, readonly) Zkbrain_parserTransportType *ble __attribute__((swift_name("ble")));
@property (class, readonly) Zkbrain_parserTransportType *classic __attribute__((swift_name("classic")));
@property (class, readonly) NSArray<Zkbrain_parserTransportType *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 🌟 1. 定义蓝牙传输通道
 * 用于 UI 层区分底层该用哪个连接库 (GATT 还是 SPP/Socket)
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserTransportType *> *)values __attribute__((swift_name("values()")));
@end


/**
 * 🌟 脑电设备广播 Flag 标志位解析实体
 * 对应厂商自定义数据中第 17 字节 (Flag)
 *
 * 协议规范：
 * - Bit 0: 网络通信属性 [0: 蓝牙设备, 1: 配网设备]
 * - Bit 1: 绑定状态 [0: 设备未绑定, 1: 设备已绑定]
 * - Bit 2 ~ Bit 4: [保留]
 * - Bit 5 ~ Bit 7: [000: 协议版本号 (0~7)]
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainAdvFlag")))
@interface Zkbrain_parserZKBrainAdvFlag : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserZKBrainAdvFlagCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) BOOL isBound __attribute__((swift_name("isBound")));
@property (readonly) BOOL isProvisioningDevice __attribute__((swift_name("isProvisioningDevice")));
@property (readonly) int32_t protocolVersion __attribute__((swift_name("protocolVersion")));
@property (readonly) int32_t rawByte __attribute__((swift_name("rawByte")));
- (instancetype)initWithRawByte:(int32_t)rawByte isProvisioningDevice:(BOOL)isProvisioningDevice isBound:(BOOL)isBound protocolVersion:(int32_t)protocolVersion __attribute__((swift_name("init(rawByte:isProvisioningDevice:isBound:protocolVersion:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainAdvFlag *)doCopyRawByte:(int32_t)rawByte isProvisioningDevice:(BOOL)isProvisioningDevice isBound:(BOOL)isBound protocolVersion:(int32_t)protocolVersion __attribute__((swift_name("doCopy(rawByte:isProvisioningDevice:isBound:protocolVersion:)")));

/**
 * 🌟 脑电设备广播 Flag 标志位解析实体
 * 对应厂商自定义数据中第 17 字节 (Flag)
 *
 * 协议规范：
 * - Bit 0: 网络通信属性 [0: 蓝牙设备, 1: 配网设备]
 * - Bit 1: 绑定状态 [0: 设备未绑定, 1: 设备已绑定]
 * - Bit 2 ~ Bit 4: [保留]
 * - Bit 5 ~ Bit 7: [000: 协议版本号 (0~7)]
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 🌟 脑电设备广播 Flag 标志位解析实体
 * 对应厂商自定义数据中第 17 字节 (Flag)
 *
 * 协议规范：
 * - Bit 0: 网络通信属性 [0: 蓝牙设备, 1: 配网设备]
 * - Bit 1: 绑定状态 [0: 设备未绑定, 1: 设备已绑定]
 * - Bit 2 ~ Bit 4: [保留]
 * - Bit 5 ~ Bit 7: [000: 协议版本号 (0~7)]
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 🌟 脑电设备广播 Flag 标志位解析实体
 * 对应厂商自定义数据中第 17 字节 (Flag)
 *
 * 协议规范：
 * - Bit 0: 网络通信属性 [0: 蓝牙设备, 1: 配网设备]
 * - Bit 1: 绑定状态 [0: 设备未绑定, 1: 设备已绑定]
 * - Bit 2 ~ Bit 4: [保留]
 * - Bit 5 ~ Bit 7: [000: 协议版本号 (0~7)]
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainAdvFlag.Companion")))
@interface Zkbrain_parserZKBrainAdvFlagCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainAdvFlagCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (Zkbrain_parserZKBrainAdvFlag *)parseFlagByte:(int8_t)flagByte __attribute__((swift_name("parse(flagByte:)")));
- (Zkbrain_parserZKBrainAdvFlag *)parseRawInt:(int32_t)rawInt __attribute__((swift_name("parse(rawInt:)")));
@end


/**
 * 🌟 脑电设备广播包完整解析实体 (17 字节厂商自定义数据)
 *
 * 协议定义：
 * +------------+--------+----------+----------+--------+
 * | dataLength | ADtype |  厂商 ID  |  设备 SN  |  Flag  |
 * |   1 byte   | 1 byte |  2 byte  | 13 byte  | 1 byte |
 * |    0x11    |  0xFF  | 0x5A,0x4B|  13 字符  |   xx   |
 * +------------+--------+----------+----------+--------+
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainAdvPayload")))
@interface Zkbrain_parserZKBrainAdvPayload : Zkbrain_parserBase
@property (readonly) int32_t adType __attribute__((swift_name("adType")));
@property (readonly) int32_t dataLength __attribute__((swift_name("dataLength")));
@property (readonly) Zkbrain_parserZKBrainAdvFlag *flag __attribute__((swift_name("flag")));
@property (readonly) Zkbrain_parserZKBrainManufacturer *manufacturer __attribute__((swift_name("manufacturer")));
@property (readonly) NSString *manufacturerId __attribute__((swift_name("manufacturerId")));
@property (readonly) NSString *rawSnHex __attribute__((swift_name("rawSnHex")));
@property (readonly) NSString *sn __attribute__((swift_name("sn")));
- (instancetype)initWithDataLength:(int32_t)dataLength adType:(int32_t)adType manufacturerId:(NSString *)manufacturerId manufacturer:(Zkbrain_parserZKBrainManufacturer *)manufacturer sn:(NSString *)sn rawSnHex:(NSString *)rawSnHex flag:(Zkbrain_parserZKBrainAdvFlag *)flag __attribute__((swift_name("init(dataLength:adType:manufacturerId:manufacturer:sn:rawSnHex:flag:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainAdvPayload *)doCopyDataLength:(int32_t)dataLength adType:(int32_t)adType manufacturerId:(NSString *)manufacturerId manufacturer:(Zkbrain_parserZKBrainManufacturer *)manufacturer sn:(NSString *)sn rawSnHex:(NSString *)rawSnHex flag:(Zkbrain_parserZKBrainAdvFlag *)flag __attribute__((swift_name("doCopy(dataLength:adType:manufacturerId:manufacturer:sn:rawSnHex:flag:)")));

/**
 * 🌟 脑电设备广播包完整解析实体 (17 字节厂商自定义数据)
 *
 * 协议定义：
 * +------------+--------+----------+----------+--------+
 * | dataLength | ADtype |  厂商 ID  |  设备 SN  |  Flag  |
 * |   1 byte   | 1 byte |  2 byte  | 13 byte  | 1 byte |
 * |    0x11    |  0xFF  | 0x5A,0x4B|  13 字符  |   xx   |
 * +------------+--------+----------+----------+--------+
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 🌟 脑电设备广播包完整解析实体 (17 字节厂商自定义数据)
 *
 * 协议定义：
 * +------------+--------+----------+----------+--------+
 * | dataLength | ADtype |  厂商 ID  |  设备 SN  |  Flag  |
 * |   1 byte   | 1 byte |  2 byte  | 13 byte  | 1 byte |
 * |    0x11    |  0xFF  | 0x5A,0x4B|  13 字符  |   xx   |
 * +------------+--------+----------+----------+--------+
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 🌟 脑电设备广播包完整解析实体 (17 字节厂商自定义数据)
 *
 * 协议定义：
 * +------------+--------+----------+----------+--------+
 * | dataLength | ADtype |  厂商 ID  |  设备 SN  |  Flag  |
 * |   1 byte   | 1 byte |  2 byte  | 13 byte  | 1 byte |
 * |    0x11    |  0xFF  | 0x5A,0x4B|  13 字符  |   xx   |
 * +------------+--------+----------+----------+--------+
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainConnectionState")))
@interface Zkbrain_parserZKBrainConnectionState : Zkbrain_parserKotlinEnum<Zkbrain_parserZKBrainConnectionState *>
@property (class, readonly) Zkbrain_parserZKBrainConnectionState *disconnected __attribute__((swift_name("disconnected")));
@property (class, readonly) Zkbrain_parserZKBrainConnectionState *connecting __attribute__((swift_name("connecting")));
@property (class, readonly) Zkbrain_parserZKBrainConnectionState *connected __attribute__((swift_name("connected")));
@property (class, readonly) Zkbrain_parserZKBrainConnectionState *discoveringServices __attribute__((swift_name("discoveringServices")));
@property (class, readonly) Zkbrain_parserZKBrainConnectionState *ready __attribute__((swift_name("ready")));
@property (class, readonly) Zkbrain_parserZKBrainConnectionState *error __attribute__((swift_name("error")));
@property (class, readonly) Zkbrain_parserZKBrainConnectionState *errorTimeout __attribute__((swift_name("errorTimeout")));
@property (class, readonly) Zkbrain_parserZKBrainConnectionState *errorUnauthorized __attribute__((swift_name("errorUnauthorized")));
@property (class, readonly) Zkbrain_parserZKBrainConnectionState *errorServiceNotFound __attribute__((swift_name("errorServiceNotFound")));
@property (class, readonly) Zkbrain_parserZKBrainConnectionState *errorException __attribute__((swift_name("errorException")));
@property (class, readonly) NSArray<Zkbrain_parserZKBrainConnectionState *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserZKBrainConnectionState *> *)values __attribute__((swift_name("values()")));
@end


/**
 * 统一跨平台蓝牙设备实体模型
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainDevice")))
@interface Zkbrain_parserZKBrainDevice : Zkbrain_parserBase
@property (readonly) NSString *address __attribute__((swift_name("address")));
@property (readonly) Zkbrain_parserZKBrainAdvPayload * _Nullable advPayload __attribute__((swift_name("advPayload")));
@property (readonly) Zkbrain_parserDeviceCategory *category __attribute__((swift_name("category")));
@property (readonly) NSString *classicMacAddress __attribute__((swift_name("classicMacAddress")));
@property NSString *deviceVersion __attribute__((swift_name("deviceVersion")));
@property (readonly) BOOL hasAudio __attribute__((swift_name("hasAudio")));
@property (readonly) BOOL isBound __attribute__((swift_name("isBound")));
@property (readonly) BOOL isNeuroSky __attribute__((swift_name("isNeuroSky")));
@property (readonly) BOOL isProvisioningDevice __attribute__((swift_name("isProvisioningDevice")));
@property (readonly) BOOL isSelfDeveloped __attribute__((swift_name("isSelfDeveloped")));
@property (readonly) Zkbrain_parserZKBrainManufacturer *manufacturer __attribute__((swift_name("manufacturer")));
@property (readonly) NSString *manufacturerId __attribute__((swift_name("manufacturerId")));
@property NSString *model __attribute__((swift_name("model")));
@property (readonly) NSString *name __attribute__((swift_name("name")));
@property (readonly) NSString *otaSn __attribute__((swift_name("otaSn")));
@property (readonly) int32_t protocolVersion __attribute__((swift_name("protocolVersion")));
@property (readonly) NSString *rawSn __attribute__((swift_name("rawSn")));
@property (readonly) int32_t rssi __attribute__((swift_name("rssi")));
@property (readonly) NSString *sn __attribute__((swift_name("sn")));
@property (readonly) NSString *targetOtaSn __attribute__((swift_name("targetOtaSn")));
@property (readonly) Zkbrain_parserTransportType *transportType __attribute__((swift_name("transportType")));
@property (readonly) int32_t type __attribute__((swift_name("type")));
- (instancetype)initWithName:(NSString *)name rssi:(int32_t)rssi address:(NSString *)address sn:(NSString *)sn rawSn:(NSString *)rawSn otaSn:(NSString *)otaSn deviceVersion:(NSString *)deviceVersion model:(NSString *)model category:(Zkbrain_parserDeviceCategory *)category transportType:(Zkbrain_parserTransportType *)transportType manufacturer:(Zkbrain_parserZKBrainManufacturer *)manufacturer manufacturerId:(NSString *)manufacturerId isProvisioningDevice:(BOOL)isProvisioningDevice isBound:(BOOL)isBound protocolVersion:(int32_t)protocolVersion advPayload:(Zkbrain_parserZKBrainAdvPayload * _Nullable)advPayload hasAudio:(BOOL)hasAudio classicMacAddress:(NSString *)classicMacAddress __attribute__((swift_name("init(name:rssi:address:sn:rawSn:otaSn:deviceVersion:model:category:transportType:manufacturer:manufacturerId:isProvisioningDevice:isBound:protocolVersion:advPayload:hasAudio:classicMacAddress:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainDevice *)doCopyName:(NSString *)name rssi:(int32_t)rssi address:(NSString *)address sn:(NSString *)sn rawSn:(NSString *)rawSn otaSn:(NSString *)otaSn deviceVersion:(NSString *)deviceVersion model:(NSString *)model category:(Zkbrain_parserDeviceCategory *)category transportType:(Zkbrain_parserTransportType *)transportType manufacturer:(Zkbrain_parserZKBrainManufacturer *)manufacturer manufacturerId:(NSString *)manufacturerId isProvisioningDevice:(BOOL)isProvisioningDevice isBound:(BOOL)isBound protocolVersion:(int32_t)protocolVersion advPayload:(Zkbrain_parserZKBrainAdvPayload * _Nullable)advPayload hasAudio:(BOOL)hasAudio classicMacAddress:(NSString *)classicMacAddress __attribute__((swift_name("doCopy(name:rssi:address:sn:rawSn:otaSn:deviceVersion:model:category:transportType:manufacturer:manufacturerId:isProvisioningDevice:isBound:protocolVersion:advPayload:hasAudio:classicMacAddress:)")));

/**
 * 统一跨平台蓝牙设备实体模型
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 统一跨平台蓝牙设备实体模型
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 统一跨平台蓝牙设备实体模型
 */
- (NSString *)description __attribute__((swift_name("description()")));

/**
 * 🌟 明确区分 NeuroSky (MindWave) 与自研设备：
 * - MindWave 属于 NeuroSky
 * - 其他所有脑电设备均属于自研 (ZKBrain / XMind / XFocus / XSleep / BrainLink / xpain / MW / TGAM 等)
 */

/**
 * 🚀 获取用于 OTA 固件升级时匹配目标设备的 SN
 * - 自研设备：为广播中的 SN
 * - MindWave 设备：为广播中的截断码或 Hex
 */

/**
 * 兼容旧版 SDK 的 type 字段：
 * 0: 新型智能系列 (我们的脑电设备)
 * 1: 经典系列及其他设备 (手表等)
 *
 * 💡 架构优化：不再在实体类中硬编码前缀列表！
 * 具体的字符串匹配工作已经交给了 Scanner 层和 Config，
 * 这里只需根据 category 直接映射，做到完美的逻辑解耦。
 */
@end


/**
 * 🌟 包含设备信息和断开原因的完整事件
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainDisconnectEvent")))
@interface Zkbrain_parserZKBrainDisconnectEvent : Zkbrain_parserBase
@property (readonly) Zkbrain_parserZKBrainDevice *device __attribute__((swift_name("device")));
@property (readonly) Zkbrain_parserZKBrainDisconnectReason *reason __attribute__((swift_name("reason")));
- (instancetype)initWithDevice:(Zkbrain_parserZKBrainDevice *)device reason:(Zkbrain_parserZKBrainDisconnectReason *)reason __attribute__((swift_name("init(device:reason:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainDisconnectEvent *)doCopyDevice:(Zkbrain_parserZKBrainDevice *)device reason:(Zkbrain_parserZKBrainDisconnectReason *)reason __attribute__((swift_name("doCopy(device:reason:)")));

/**
 * 🌟 包含设备信息和断开原因的完整事件
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 🌟 包含设备信息和断开原因的完整事件
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 🌟 包含设备信息和断开原因的完整事件
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 🌟 统一的断开原因枚举（抹平 Android/iOS 差异）
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainDisconnectReason")))
@interface Zkbrain_parserZKBrainDisconnectReason : Zkbrain_parserKotlinEnum<Zkbrain_parserZKBrainDisconnectReason *>
@property (class, readonly) Zkbrain_parserZKBrainDisconnectReason *normal __attribute__((swift_name("normal")));
@property (class, readonly) Zkbrain_parserZKBrainDisconnectReason *linkLoss __attribute__((swift_name("linkLoss")));
@property (class, readonly) Zkbrain_parserZKBrainDisconnectReason *peerKicked __attribute__((swift_name("peerKicked")));
@property (class, readonly) Zkbrain_parserZKBrainDisconnectReason *systemError __attribute__((swift_name("systemError")));
@property (class, readonly) NSArray<Zkbrain_parserZKBrainDisconnectReason *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 🌟 统一的断开原因枚举（抹平 Android/iOS 差异）
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserZKBrainDisconnectReason *> *)values __attribute__((swift_name("values()")));
@end


/**
 * 硬件故障与无数据诊断事件 (通过 ZKBrainManager.hardwareError / currentHardwareError 对外广播)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainHardwareErrorEvent")))
@interface Zkbrain_parserZKBrainHardwareErrorEvent : Zkbrain_parserBase
@property (readonly) int32_t code __attribute__((swift_name("code")));
@property (readonly) NSString *deviceAddress __attribute__((swift_name("deviceAddress")));
@property (readonly) BOOL isRecovered __attribute__((swift_name("isRecovered")));
@property (readonly) NSString *message __attribute__((swift_name("message")));
@property (readonly) NSString *rawResponse __attribute__((swift_name("rawResponse")));
@property (readonly) int64_t timestampMs __attribute__((swift_name("timestampMs")));
@property (readonly) Zkbrain_parserZKBrainHardwareErrorType *type __attribute__((swift_name("type")));
- (instancetype)initWithType:(Zkbrain_parserZKBrainHardwareErrorType *)type code:(int32_t)code message:(NSString *)message deviceAddress:(NSString *)deviceAddress rawResponse:(NSString *)rawResponse isRecovered:(BOOL)isRecovered timestampMs:(int64_t)timestampMs __attribute__((swift_name("init(type:code:message:deviceAddress:rawResponse:isRecovered:timestampMs:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainHardwareErrorEvent *)doCopyType:(Zkbrain_parserZKBrainHardwareErrorType *)type code:(int32_t)code message:(NSString *)message deviceAddress:(NSString *)deviceAddress rawResponse:(NSString *)rawResponse isRecovered:(BOOL)isRecovered timestampMs:(int64_t)timestampMs __attribute__((swift_name("doCopy(type:code:message:deviceAddress:rawResponse:isRecovered:timestampMs:)")));

/**
 * 硬件故障与无数据诊断事件 (通过 ZKBrainManager.hardwareError / currentHardwareError 对外广播)
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 硬件故障与无数据诊断事件 (通过 ZKBrainManager.hardwareError / currentHardwareError 对外广播)
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 硬件故障与无数据诊断事件 (通过 ZKBrainManager.hardwareError / currentHardwareError 对外广播)
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 脑电硬件故障与链路诊断错误类型
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainHardwareErrorType")))
@interface Zkbrain_parserZKBrainHardwareErrorType : Zkbrain_parserKotlinEnum<Zkbrain_parserZKBrainHardwareErrorType *>
@property (class, readonly) Zkbrain_parserZKBrainHardwareErrorType *eegModuleDisconnected __attribute__((swift_name("eegModuleDisconnected")));
@property (class, readonly) Zkbrain_parserZKBrainHardwareErrorType *eegCommUnstable __attribute__((swift_name("eegCommUnstable")));
@property (class, readonly) Zkbrain_parserZKBrainHardwareErrorType *bleCommUnstable __attribute__((swift_name("bleCommUnstable")));
@property (class, readonly) Zkbrain_parserZKBrainHardwareErrorType *noDataTimeout __attribute__((swift_name("noDataTimeout")));
@property (class, readonly) Zkbrain_parserZKBrainHardwareErrorType *unknownHardwareError __attribute__((swift_name("unknownHardwareError")));
@property (class, readonly) NSArray<Zkbrain_parserZKBrainHardwareErrorType *> *entries __attribute__((swift_name("entries")));
@property (readonly) int32_t code __attribute__((swift_name("code")));
@property (readonly) NSString *defaultMessage __attribute__((swift_name("defaultMessage")));
@property (readonly) BOOL isFatalForEeg __attribute__((swift_name("isFatalForEeg")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 脑电硬件故障与链路诊断错误类型
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserZKBrainHardwareErrorType *> *)values __attribute__((swift_name("values()")));
@end


/**
 * 🌟 脑电设备厂商枚举
 * 根据广播中的 2 字节厂商 ID 区分设备归属
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainManufacturer")))
@interface Zkbrain_parserZKBrainManufacturer : Zkbrain_parserKotlinEnum<Zkbrain_parserZKBrainManufacturer *>
@property (class, readonly, getter=companion) Zkbrain_parserZKBrainManufacturerCompanion *companion __attribute__((swift_name("companion")));
@property (class, readonly) Zkbrain_parserZKBrainManufacturer *zkTeco __attribute__((swift_name("zkTeco")));
@property (class, readonly) Zkbrain_parserZKBrainManufacturer *neuroSky __attribute__((swift_name("neuroSky")));
@property (class, readonly) Zkbrain_parserZKBrainManufacturer *other __attribute__((swift_name("other")));
@property (class, readonly) NSArray<Zkbrain_parserZKBrainManufacturer *> *entries __attribute__((swift_name("entries")));
@property (readonly) NSString *displayName __attribute__((swift_name("displayName")));
@property (readonly) NSString *idHex __attribute__((swift_name("idHex")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 🌟 脑电设备厂商枚举
 * 根据广播中的 2 字节厂商 ID 区分设备归属
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserZKBrainManufacturer *> *)values __attribute__((swift_name("values()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainManufacturer.Companion")))
@interface Zkbrain_parserZKBrainManufacturerCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainManufacturerCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (Zkbrain_parserZKBrainManufacturer *)fromIdHexHex:(NSString *)hex __attribute__((swift_name("fromIdHex(hex:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainScanState")))
@interface Zkbrain_parserZKBrainScanState : Zkbrain_parserKotlinEnum<Zkbrain_parserZKBrainScanState *>
@property (class, readonly) Zkbrain_parserZKBrainScanState *idle __attribute__((swift_name("idle")));
@property (class, readonly) Zkbrain_parserZKBrainScanState *scanning __attribute__((swift_name("scanning")));
@property (class, readonly) Zkbrain_parserZKBrainScanState *error __attribute__((swift_name("error")));
@property (class, readonly) NSArray<Zkbrain_parserZKBrainScanState *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserZKBrainScanState *> *)values __attribute__((swift_name("values()")));
@end


/**
 * SDK 运行时自检总览报告（供发版后及宿主初始化预检）
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainSelfCheckReport")))
@interface Zkbrain_parserZKBrainSelfCheckReport : Zkbrain_parserBase
@property (readonly) BOOL allPassed __attribute__((swift_name("allPassed")));
@property (readonly) NSArray<Zkbrain_parserDiagnosticCheckItem *> *checks __attribute__((swift_name("checks")));
@property (readonly) int64_t generatedAtSec __attribute__((swift_name("generatedAtSec")));
@property (readonly) NSString *platform __attribute__((swift_name("platform")));
@property (readonly) NSString *sdkVersion __attribute__((swift_name("sdkVersion")));
- (instancetype)initWithSdkVersion:(NSString *)sdkVersion platform:(NSString *)platform allPassed:(BOOL)allPassed checks:(NSArray<Zkbrain_parserDiagnosticCheckItem *> *)checks generatedAtSec:(int64_t)generatedAtSec __attribute__((swift_name("init(sdkVersion:platform:allPassed:checks:generatedAtSec:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainSelfCheckReport *)doCopySdkVersion:(NSString *)sdkVersion platform:(NSString *)platform allPassed:(BOOL)allPassed checks:(NSArray<Zkbrain_parserDiagnosticCheckItem *> *)checks generatedAtSec:(int64_t)generatedAtSec __attribute__((swift_name("doCopy(sdkVersion:platform:allPassed:checks:generatedAtSec:)")));

/**
 * SDK 运行时自检总览报告（供发版后及宿主初始化预检）
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * SDK 运行时自检总览报告（供发版后及宿主初始化预检）
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * SDK 运行时自检总览报告（供发版后及宿主初始化预检）
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentConfig")))
@interface Zkbrain_parserScentConfig : Zkbrain_parserBase
@property (readonly) int64_t defaultConnectTimeout __attribute__((swift_name("defaultConnectTimeout")));
@property (readonly) NSArray<NSString *> *whiteListPrefixes __attribute__((swift_name("whiteListPrefixes")));
- (instancetype)initWithWhiteListPrefixes:(NSArray<NSString *> *)whiteListPrefixes defaultConnectTimeout:(int64_t)defaultConnectTimeout __attribute__((swift_name("init(whiteListPrefixes:defaultConnectTimeout:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentConfig *)doCopyWhiteListPrefixes:(NSArray<NSString *> *)whiteListPrefixes defaultConnectTimeout:(int64_t)defaultConnectTimeout __attribute__((swift_name("doCopy(whiteListPrefixes:defaultConnectTimeout:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchConfig")))
@interface Zkbrain_parserWatchConfig : Zkbrain_parserBase
@property (readonly) int64_t defaultConnectTimeout __attribute__((swift_name("defaultConnectTimeout")));
@property (readonly) NSArray<NSString *> *whiteListPrefixes __attribute__((swift_name("whiteListPrefixes")));
- (instancetype)initWithWhiteListPrefixes:(NSArray<NSString *> *)whiteListPrefixes defaultConnectTimeout:(int64_t)defaultConnectTimeout __attribute__((swift_name("init(whiteListPrefixes:defaultConnectTimeout:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchConfig *)doCopyWhiteListPrefixes:(NSArray<NSString *> *)whiteListPrefixes defaultConnectTimeout:(int64_t)defaultConnectTimeout __attribute__((swift_name("doCopy(whiteListPrefixes:defaultConnectTimeout:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainConfig")))
@interface Zkbrain_parserZKBrainConfig : Zkbrain_parserBase
@property (readonly) NSArray<NSString *> *audioBciPrefixes __attribute__((swift_name("audioBciPrefixes")));
@property (readonly) BOOL autoConnectClassicAudio __attribute__((swift_name("autoConnectClassicAudio")));
@property (readonly) int64_t defaultConnectTimeout __attribute__((swift_name("defaultConnectTimeout")));
@property (readonly) BOOL enableClassicScan __attribute__((swift_name("enableClassicScan")));
@property (readonly) BOOL enableDebugLog __attribute__((swift_name("enableDebugLog")));
@property (readonly) NSArray<NSString *> *headsetPrefixes __attribute__((swift_name("headsetPrefixes")));
@property (readonly) NSArray<NSString *> *jieliBrainPrefixes __attribute__((swift_name("jieliBrainPrefixes")));
@property (readonly) NSString *readUuid __attribute__((swift_name("readUuid")));
@property (readonly) NSArray<NSString *> *scentPrefixes __attribute__((swift_name("scentPrefixes")));
@property (readonly) NSString *serviceUuid __attribute__((swift_name("serviceUuid")));
@property (readonly) NSArray<NSString *> *watchPrefixes __attribute__((swift_name("watchPrefixes")));
@property (readonly) NSArray<NSString *> *whiteListPrefixes __attribute__((swift_name("whiteListPrefixes")));
@property (readonly) NSString *writeUuid __attribute__((swift_name("writeUuid")));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (instancetype)initWithWhiteListPrefixes:(NSArray<NSString *> *)whiteListPrefixes jieliBrainPrefixes:(NSArray<NSString *> *)jieliBrainPrefixes audioBciPrefixes:(NSArray<NSString *> *)audioBciPrefixes autoConnectClassicAudio:(BOOL)autoConnectClassicAudio watchPrefixes:(NSArray<NSString *> *)watchPrefixes headsetPrefixes:(NSArray<NSString *> *)headsetPrefixes scentPrefixes:(NSArray<NSString *> *)scentPrefixes serviceUuid:(NSString *)serviceUuid readUuid:(NSString *)readUuid writeUuid:(NSString *)writeUuid defaultConnectTimeout:(int64_t)defaultConnectTimeout enableDebugLog:(BOOL)enableDebugLog enableClassicScan:(BOOL)enableClassicScan __attribute__((swift_name("init(whiteListPrefixes:jieliBrainPrefixes:audioBciPrefixes:autoConnectClassicAudio:watchPrefixes:headsetPrefixes:scentPrefixes:serviceUuid:readUuid:writeUuid:defaultConnectTimeout:enableDebugLog:enableClassicScan:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainConfig *)doCopyWhiteListPrefixes:(NSArray<NSString *> *)whiteListPrefixes jieliBrainPrefixes:(NSArray<NSString *> *)jieliBrainPrefixes audioBciPrefixes:(NSArray<NSString *> *)audioBciPrefixes autoConnectClassicAudio:(BOOL)autoConnectClassicAudio watchPrefixes:(NSArray<NSString *> *)watchPrefixes headsetPrefixes:(NSArray<NSString *> *)headsetPrefixes scentPrefixes:(NSArray<NSString *> *)scentPrefixes serviceUuid:(NSString *)serviceUuid readUuid:(NSString *)readUuid writeUuid:(NSString *)writeUuid defaultConnectTimeout:(int64_t)defaultConnectTimeout enableDebugLog:(BOOL)enableDebugLog enableClassicScan:(BOOL)enableClassicScan __attribute__((swift_name("doCopy(whiteListPrefixes:jieliBrainPrefixes:audioBciPrefixes:autoConnectClassicAudio:watchPrefixes:headsetPrefixes:scentPrefixes:serviceUuid:readUuid:writeUuid:defaultConnectTimeout:enableDebugLog:enableClassicScan:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 🌟 脑电设备电池电量防抖平滑器 (Battery Smoother)
 *
 * 工业级 BMS 核心机制：
 * 1. 【冷启动初值平滑定锚】：首包到达立即锁定基准输出，连接前 2 秒内允许权威源精准对齐稳态基准。
 * 2. 【放电速率物理限制 (Discharge Rate Limiter)】：放电过程中两次掉电 (减少 1%) 的物理间隔
 *    不得低于 25 秒，彻底消灭开机点火瞬间（512Hz 射频大电流）导致的 3 秒掉 1% 连环暴跌现象。
 * 3. 【严格放电单调不增】：放电使用过程中坚决拦截任何端电压反弹杂波，对外绝不出现“少变多”。
 * 4. 【双源锁定与 EMA 白噪消除】：标准服务到达后彻底屏蔽协议流干扰，EMA 平滑压降。
 * 5. 【真实充电智能确认】：连续高电量或大幅跳升识别真实充电，平滑允许回升。
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BatterySmoother")))
@interface Zkbrain_parserBatterySmoother : Zkbrain_parserBase
@property (readonly) int32_t currentBattery __attribute__((swift_name("currentBattery")));
@property (readonly) BOOL hasValidBattery __attribute__((swift_name("hasValidBattery")));
- (instancetype)initWithMinDischargeIntervalMs:(int64_t)minDischargeIntervalMs initialAnchorWindowMs:(int64_t)initialAnchorWindowMs streamAlpha:(double)streamAlpha chargeConfirmCountThreshold:(int32_t)chargeConfirmCountThreshold fastChargeDelta:(int32_t)fastChargeDelta fastChargeConfirmCount:(int32_t)fastChargeConfirmCount __attribute__((swift_name("init(minDischargeIntervalMs:initialAnchorWindowMs:streamAlpha:chargeConfirmCountThreshold:fastChargeDelta:fastChargeConfirmCount:)"))) __attribute__((objc_designated_initializer));

/**
 * 过滤并更新电量（冷启动初值平滑锁定 + 放电速率物理限制）
 *
 * @param inputBattery 底层上报的原始有效电量 (1..100)
 * @param isStandardBle 是否为标准 BLE 电池服务 (0x2A19) 上报。
 * @return 经过平滑滤波与放电限速后的最终稳定电量 (1..100)
 */
- (int32_t)filterInputBattery:(int32_t)inputBattery isStandardBle:(BOOL)isStandardBle __attribute__((swift_name("filter(inputBattery:isStandardBle:)")));

/**
 * 重置所有状态（断开连接、切换设备或调用 reset 时调用）
 */
- (void)reset __attribute__((swift_name("reset()")));

/**
 * 当前对外展示的稳定电量 (1..100，若无有效电量则返回 0)
 */

/**
 * 当前是否已有有效电量
 */
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DeviceClassifier")))
@interface Zkbrain_parserDeviceClassifier : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserDeviceClassifier *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)deviceClassifier __attribute__((swift_name("init()")));

/**
 * 根据设备名称精准分类
 */
- (Zkbrain_parserZKDeviceType *)classifyName:(NSString * _Nullable)name __attribute__((swift_name("classify(name:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBleCentral")))
@interface Zkbrain_parserZKBleCentral : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBleCentral *shared __attribute__((swift_name("shared")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> bciConnState __attribute__((swift_name("bciConnState")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> scannedDevices __attribute__((swift_name("scannedDevices")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> scentConnState __attribute__((swift_name("scentConnState")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> watchConnState __attribute__((swift_name("watchConnState")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBleCentral __attribute__((swift_name("init()")));

/**
 * 路由入口：根据设备类型决定分发给哪个协议栈
 */
- (void)connectTarget:(Zkbrain_parserZKScannedDevice *)target __attribute__((swift_name("connect(target:)")));
- (void)startScanTimeoutMillis:(int64_t)timeoutMillis isContinuous:(BOOL)isContinuous __attribute__((swift_name("startScan(timeoutMillis:isContinuous:)")));
- (void)stopScan __attribute__((swift_name("stopScan()")));
@end


/**
 * 🌟 脑电设备广播协议专用解析器
 * 严格按照协议规范解析 17 字节厂商自定义数据：
 * - dataLength: 1 字节 (0x11 = 17)
 * - ADtype: 1 字节 (0xFF)
 * - 厂商 ID: 2 字节 (如 0x5A, 0x4B)
 * - 设备 SN: 13 字节 (ASCII 字符序列号)
 * - Flag: 1 字节 (Bit0: 配网/蓝牙, Bit1: 绑定状态, Bit5~7: 协议版本号)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainAdvParser")))
@interface Zkbrain_parserZKBrainAdvParser : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainAdvParser *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 🌟 脑电设备广播协议专用解析器
 * 严格按照协议规范解析 17 字节厂商自定义数据：
 * - dataLength: 1 字节 (0x11 = 17)
 * - ADtype: 1 字节 (0xFF)
 * - 厂商 ID: 2 字节 (如 0x5A, 0x4B)
 * - 设备 SN: 13 字节 (ASCII 字符序列号)
 * - Flag: 1 字节 (Bit0: 配网/蓝牙, Bit1: 绑定状态, Bit5~7: 协议版本号)
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBrainAdvParser __attribute__((swift_name("init()")));

/**
 * 从原始 BLE 广播字节流中提取并解析 17 字节脑机厂商自定义数据
 * @param rawBytes 广播包原始字节数组
 */
- (Zkbrain_parserZKBrainAdvPayload * _Nullable)parseRawBytes:(Zkbrain_parserKotlinByteArray * _Nullable)rawBytes __attribute__((swift_name("parse(rawBytes:)")));

/**
 * 兜底：从原始 Hex 字符串中进行特征匹配并提取
 */
- (Zkbrain_parserZKBrainAdvPayload * _Nullable)parseFromRawHexRawHex:(NSString *)rawHex __attribute__((swift_name("parseFromRawHex(rawHex:)")));

/**
 * 解析纯厂商自定义数据字段 (排除 len 与 ADtype 后的载荷，或包含完整 16 字节以上数据)
 * @param mfgBytes 厂商数据字节
 * @param declaredLen AD 声明长度
 */
- (Zkbrain_parserZKBrainAdvPayload * _Nullable)parseManufacturerDataMfgBytes:(Zkbrain_parserKotlinByteArray *)mfgBytes declaredLen:(int32_t)declaredLen __attribute__((swift_name("parseManufacturerData(mfgBytes:declaredLen:)")));
@end


/**
 * 🌟 ZKBrain 统一 SN 生成器
 * 当第三方脑电设备 (如 MindWave / TGAM / xpain 等) 未在广播中附带自研动态防伪 SN 时，
 * 依据蓝牙厂商数据标识与 MAC 地址 (或 iOS UUID) 生成稳定、唯一、跨平台一致的 16 位十六进制 SN。
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainSnGenerator")))
@interface Zkbrain_parserZKBrainSnGenerator : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainSnGenerator *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 🌟 ZKBrain 统一 SN 生成器
 * 当第三方脑电设备 (如 MindWave / TGAM / xpain 等) 未在广播中附带自研动态防伪 SN 时，
 * 依据蓝牙厂商数据标识与 MAC 地址 (或 iOS UUID) 生成稳定、唯一、跨平台一致的 16 位十六进制 SN。
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBrainSnGenerator __attribute__((swift_name("init()")));

/**
 * 🌟 将脑机设备获取到的原始 Hex 或 SN 字符串转换为标准 ASCII SN
 * 规则：
 * 1. 默认截取后 13 字节 (即最后 26 个 Hex 字符)；
 * 2. 将 Hex 逐字节解析转换为 ASCII 字符串 (如 50375343323633333030303331 -> "P7SC263300031", 3633333030303331 -> "63300031")；
 * 3. 若输入本身已经是纯 ASCII 字符串，则截取最后 13 位返回。
 */
- (NSString *)formatToAsciiSnRawInput:(NSString *)rawInput __attribute__((swift_name("formatToAsciiSn(rawInput:)")));

/**
 * 生成 16 位固定 SN
 * @param manufacturerPrefix 蓝牙广播中的厂商数据或标识 (如 "5A4B", "MINDWAVE")
 * @param address 设备的 MAC 地址或 iOS UUID 字符串
 */
- (NSString *)generateFallbackSnManufacturerPrefix:(NSString *)manufacturerPrefix address:(NSString *)address __attribute__((swift_name("generateFallbackSn(manufacturerPrefix:address:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKDeviceType")))
@interface Zkbrain_parserZKDeviceType : Zkbrain_parserKotlinEnum<Zkbrain_parserZKDeviceType *>
@property (class, readonly) Zkbrain_parserZKDeviceType *watch __attribute__((swift_name("watch")));
@property (class, readonly) Zkbrain_parserZKDeviceType *bci __attribute__((swift_name("bci")));
@property (class, readonly) Zkbrain_parserZKDeviceType *scent __attribute__((swift_name("scent")));
@property (class, readonly) Zkbrain_parserZKDeviceType *unknown __attribute__((swift_name("unknown")));
@property (class, readonly) NSArray<Zkbrain_parserZKDeviceType *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserZKDeviceType *> *)values __attribute__((swift_name("values()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKScannedDevice")))
@interface Zkbrain_parserZKScannedDevice : Zkbrain_parserBase
@property (readonly) Zkbrain_parserZKBrainDevice *device __attribute__((swift_name("device")));
@property (readonly) Zkbrain_parserZKDeviceType *type __attribute__((swift_name("type")));
- (instancetype)initWithDevice:(Zkbrain_parserZKBrainDevice *)device type:(Zkbrain_parserZKDeviceType *)type __attribute__((swift_name("init(device:type:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKScannedDevice *)doCopyDevice:(Zkbrain_parserZKBrainDevice *)device type:(Zkbrain_parserZKDeviceType *)type __attribute__((swift_name("doCopy(device:type:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((swift_name("IParser")))
@protocol Zkbrain_parserIParser
@required
- (void)parseBytesBytes:(Zkbrain_parserKotlinByteArray *)bytes __attribute__((swift_name("parseBytes(bytes:)")));
- (void)setDeviceModeMode:(int32_t)mode __attribute__((swift_name("setDeviceMode(mode:)")));
- (void)updateBatteryBattery:(int32_t)battery __attribute__((swift_name("updateBattery(battery:)")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> brainData __attribute__((swift_name("brainData")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> rawdata __attribute__((swift_name("rawdata")));
@end

__attribute__((swift_name("IScanner")))
@protocol Zkbrain_parserIScanner
@required
- (void)startScanTimeoutMillis:(int64_t)timeoutMillis isContinuous:(BOOL)isContinuous __attribute__((swift_name("startScan(timeoutMillis:isContinuous:)")));
- (void)stopScan __attribute__((swift_name("stopScan()")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> scannedDevices __attribute__((swift_name("scannedDevices")));
@end


/**
 * SDK 全链路可追溯诊断中心：
 * 1. 维护线程安全的最近 80 条状态机面包屑轨迹；
 * 2. 提供跨端核心链路运行时自检（协议帧/硬件错误解析/端侧封包与归档）；
 * 3. 一键生成脱敏诊断快照报告（供故障回溯与工单排查）。
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainDiagnostics")))
@interface Zkbrain_parserZKBrainDiagnostics : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainDiagnostics *shared __attribute__((swift_name("shared")));
@property (readonly) NSString *SDK_VERSION __attribute__((swift_name("SDK_VERSION")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * SDK 全链路可追溯诊断中心：
 * 1. 维护线程安全的最近 80 条状态机面包屑轨迹；
 * 2. 提供跨端核心链路运行时自检（协议帧/硬件错误解析/端侧封包与归档）；
 * 3. 一键生成脱敏诊断快照报告（供故障回溯与工单排查）。
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBrainDiagnostics __attribute__((swift_name("init()")));
- (NSString *)buildBreadcrumbsJson __attribute__((swift_name("buildBreadcrumbsJson()")));

/**
 * 组装脱敏后的标准 ZIP 诊断现场档案（含 diagnostic_report.txt + breadcrumbs.json + 轮转黑匣子日志）
 */
- (Zkbrain_parserKotlinByteArray *)buildDiagnosticZipBytesPlatformName:(NSString *)platformName extraChecks:(NSArray<Zkbrain_parserDiagnosticCheckItem *> *)extraChecks __attribute__((swift_name("buildDiagnosticZipBytes(platformName:extraChecks:)")));
- (void)clearBreadcrumbs __attribute__((swift_name("clearBreadcrumbs()")));
- (NSString * _Nullable)exportDiagnosticArchiveToFilePlatformName:(NSString *)platformName outputPath:(NSString *)outputPath fileSystem:(Zkbrain_parserOkioFileSystem *)fileSystem extraChecks:(NSArray<Zkbrain_parserDiagnosticCheckItem *> *)extraChecks __attribute__((swift_name("exportDiagnosticArchiveToFile(platformName:outputPath:fileSystem:extraChecks:)")));
- (NSString *)exportDiagnosticReportPlatformName:(NSString *)platformName extraChecks:(NSArray<Zkbrain_parserDiagnosticCheckItem *> *)extraChecks __attribute__((swift_name("exportDiagnosticReport(platformName:extraChecks:)")));
- (NSArray<Zkbrain_parserDiagnosticBreadcrumb *> *)getBreadcrumbs __attribute__((swift_name("getBreadcrumbs()")));
- (void)recordBreadcrumbCategory:(NSString *)category message:(NSString *)message __attribute__((swift_name("recordBreadcrumb(category:message:)")));
- (Zkbrain_parserZKBrainSelfCheckReport *)runCoreSelfCheckPlatformName:(NSString *)platformName extraChecks:(NSArray<Zkbrain_parserDiagnosticCheckItem *> *)extraChecks __attribute__((swift_name("runCoreSelfCheck(platformName:extraChecks:)")));
@end

__attribute__((swift_name("Kermit_coreLogWriter")))
@interface Zkbrain_parserKermit_coreLogWriter : Zkbrain_parserBase
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (BOOL)isLoggableTag:(NSString *)tag severity:(Zkbrain_parserKermit_coreSeverity *)severity __attribute__((swift_name("isLoggable(tag:severity:)")));
- (void)logSeverity:(Zkbrain_parserKermit_coreSeverity *)severity message:(NSString *)message tag:(NSString *)tag throwable:(Zkbrain_parserKotlinThrowable * _Nullable)throwable __attribute__((swift_name("log(severity:message:tag:throwable:)")));
@end


/**
 * 跨平台单队列异步黑匣子文件日志写入器：
 * 1. 每条附带精确时间戳、日志级别、TAG、自动脱敏消息及完整 Throwable.stackTraceToString()；
 * 2. 采用 A/B 双文件轮转 (`zkbrain.log` + `zkbrain.log.prev`)，单文件上限 5MB，杜绝超过上限直接 delete 丢失崩溃前上下文；
 * 3. 单协程 Channel(DROP_OLDEST) 隔离并发 I/O 竞争。
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainFileLogWriter")))
@interface Zkbrain_parserZKBrainFileLogWriter : Zkbrain_parserKermit_coreLogWriter
@property (class, readonly, getter=companion) Zkbrain_parserZKBrainFileLogWriterCompanion *companion __attribute__((swift_name("companion")));
- (instancetype)initWithLogFilePath:(NSString *)logFilePath fileSystem:(Zkbrain_parserOkioFileSystem *)fileSystem __attribute__((swift_name("init(logFilePath:fileSystem:)"))) __attribute__((objc_designated_initializer));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (instancetype)new __attribute__((unavailable));
- (void)logSeverity:(Zkbrain_parserKermit_coreSeverity *)severity message:(NSString *)message tag:(NSString *)tag throwable:(Zkbrain_parserKotlinThrowable * _Nullable)throwable __attribute__((swift_name("log(severity:message:tag:throwable:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainFileLogWriter.Companion")))
@interface Zkbrain_parserZKBrainFileLogWriterCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainFileLogWriterCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) int64_t MAX_LOG_FILE_BYTES __attribute__((swift_name("MAX_LOG_FILE_BYTES")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (NSString *)prevLogPathBasePath:(NSString *)basePath __attribute__((swift_name("prevLogPath(basePath:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainLogger")))
@interface Zkbrain_parserZKBrainLogger : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainLogger *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBrainLogger __attribute__((swift_name("init()")));

/**
 * 清空当前及历史轮转日志文件
 */
- (BOOL)clearLog __attribute__((swift_name("clearLog()")));

/**
 * 读取当前轮转日志（自动衔接 .prev 上一周期 + 当前周期末尾，防 OOM 截断）
 */
- (NSString * _Nullable)getLogContent __attribute__((swift_name("getLogContent()")));

/**
 * 获取当前配置的日志文件物理绝对路径
 */
- (NSString * _Nullable)getLogFilePath __attribute__((swift_name("getLogFilePath()")));

/**
 * SDK 初始化时调用
 */
- (void)doInitEnableConsole:(BOOL)enableConsole enableFile:(BOOL)enableFile logFilePath:(NSString * _Nullable)logFilePath fileSystem:(Zkbrain_parserOkioFileSystem * _Nullable)fileSystem __attribute__((swift_name("doInit(enableConsole:enableFile:logFilePath:fileSystem:)")));

/**
 * 运行时动态切换开关
 */
- (void)setLogEnabledEnableConsole:(BOOL)enableConsole enableFile:(BOOL)enableFile __attribute__((swift_name("setLogEnabled(enableConsole:enableFile:)")));

/**
 * 崩溃或致命异常发生时同步紧急落盘，确保在进程终止前保存现场
 */
- (void)writeEmergencyCrashRecordCrashSummary:(NSString *)crashSummary __attribute__((swift_name("writeEmergencyCrashRecord(crashSummary:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("DfuBridgeRegistry")))
@interface Zkbrain_parserDfuBridgeRegistry : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserDfuBridgeRegistry *shared __attribute__((swift_name("shared")));
@property id<Zkbrain_parserZKBrainIosDfuBridge> _Nullable bridge __attribute__((swift_name("bridge")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)dfuBridgeRegistry __attribute__((swift_name("init()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OtaProgress")))
@interface Zkbrain_parserOtaProgress : Zkbrain_parserBase
@property (readonly) NSString * _Nullable error __attribute__((swift_name("error")));
@property (readonly) NSString *message __attribute__((swift_name("message")));
@property (readonly) int32_t percent __attribute__((swift_name("percent")));
@property (readonly) float speed __attribute__((swift_name("speed")));
@property (readonly) Zkbrain_parserOtaState *state __attribute__((swift_name("state")));
- (instancetype)initWithState:(Zkbrain_parserOtaState *)state percent:(int32_t)percent message:(NSString *)message speed:(float)speed error:(NSString * _Nullable)error __attribute__((swift_name("init(state:percent:message:speed:error:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserOtaProgress *)doCopyState:(Zkbrain_parserOtaState *)state percent:(int32_t)percent message:(NSString *)message speed:(float)speed error:(NSString * _Nullable)error __attribute__((swift_name("doCopy(state:percent:message:speed:error:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OtaState")))
@interface Zkbrain_parserOtaState : Zkbrain_parserKotlinEnum<Zkbrain_parserOtaState *>
@property (class, readonly) Zkbrain_parserOtaState *idle __attribute__((swift_name("idle")));
@property (class, readonly) Zkbrain_parserOtaState *preparing __attribute__((swift_name("preparing")));
@property (class, readonly) Zkbrain_parserOtaState *scanning __attribute__((swift_name("scanning")));
@property (class, readonly) Zkbrain_parserOtaState *connecting __attribute__((swift_name("connecting")));
@property (class, readonly) Zkbrain_parserOtaState *starting __attribute__((swift_name("starting")));
@property (class, readonly) Zkbrain_parserOtaState *uploading __attribute__((swift_name("uploading")));
@property (class, readonly) Zkbrain_parserOtaState *completed __attribute__((swift_name("completed")));
@property (class, readonly) Zkbrain_parserOtaState *error __attribute__((swift_name("error")));
@property (class, readonly) NSArray<Zkbrain_parserOtaState *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserOtaState *> *)values __attribute__((swift_name("values()")));
@end

__attribute__((swift_name("ZKBrainIosDfuBridge")))
@protocol Zkbrain_parserZKBrainIosDfuBridge
@required
- (void)abortDfu __attribute__((swift_name("abortDfu()")));
- (void)startDfuTargetDeviceName:(NSString *)targetDeviceName zipPath:(NSString *)zipPath __attribute__((swift_name("startDfu(targetDeviceName:zipPath:)")));
@property void (^ _Nullable onStateChanged)(Zkbrain_parserInt *, Zkbrain_parserInt *, NSString *) __attribute__((swift_name("onStateChanged")));
@end

__attribute__((unavailable("Kotlin subclass of Objective-C class can't be imported")))
__attribute__((swift_name("ZKBrainOtaManager")))
@interface Zkbrain_parserZKBrainOtaManager : NSObject
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainParser")))
@interface Zkbrain_parserZKBrainParser : Zkbrain_parserBase
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> brainDataFlow __attribute__((swift_name("brainDataFlow")));
@property (readonly) NSString *deviceType __attribute__((swift_name("deviceType")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> gravityFlow __attribute__((swift_name("gravityFlow")));
@property (readonly) NSString *mac __attribute__((swift_name("mac")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> quaternionFlow __attribute__((swift_name("quaternionFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> rawWaveFlow __attribute__((swift_name("rawWaveFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> rrIntervalFlow __attribute__((swift_name("rrIntervalFlow")));
- (instancetype)initWithMac:(NSString *)mac deviceType:(NSString *)deviceType __attribute__((swift_name("init(mac:deviceType:)"))) __attribute__((objc_designated_initializer));
- (void)dispose __attribute__((swift_name("dispose()")));
- (void)parseBytesBuffer:(Zkbrain_parserKotlinByteArray *)buffer __attribute__((swift_name("parseBytes(buffer:)")));
- (void)parseNSDataNsData:(NSData *)nsData __attribute__((swift_name("parseNSData(nsData:)")));
- (void)reset __attribute__((swift_name("reset()")));
- (void)setDeviceModeMode:(int32_t)mode __attribute__((swift_name("setDeviceMode(mode:)")));
- (void)updateBatteryBattery:(int32_t)battery __attribute__((swift_name("updateBattery(battery:)")));
@end


/**
 * 兼容经典架构与独立调用的 CommandBuilder 工厂对象
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("CommandBuilder")))
@interface Zkbrain_parserCommandBuilder : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserCommandBuilder *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 兼容经典架构与独立调用的 CommandBuilder 工厂对象
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)commandBuilder __attribute__((swift_name("init()")));
- (Zkbrain_parserKotlinByteArray *)buildXmwCommandCmdCode:(int8_t)cmdCode params:(Zkbrain_parserKotlinByteArray *)params __attribute__((swift_name("buildXmwCommand(cmdCode:params:)")));
@end


/**
 * 🌟 XMW (MindWave / xpain / TGAM 系列) 专属 20 字节二进制通信协议
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("XmwProtocol")))
@interface Zkbrain_parserXmwProtocol : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserXmwProtocol *shared __attribute__((swift_name("shared")));
@property (readonly) int8_t CMD_XMW_50HZ __attribute__((swift_name("CMD_XMW_50HZ")));
@property (readonly) int8_t CMD_XMW_60HZ __attribute__((swift_name("CMD_XMW_60HZ")));
@property (readonly) int8_t CMD_XMW_BAND_OFF __attribute__((swift_name("CMD_XMW_BAND_OFF")));
@property (readonly) int8_t CMD_XMW_BAND_ON __attribute__((swift_name("CMD_XMW_BAND_ON")));
@property (readonly) int8_t CMD_XMW_BATTERY __attribute__((swift_name("CMD_XMW_BATTERY")));
@property (readonly) int8_t CMD_XMW_OTA __attribute__((swift_name("CMD_XMW_OTA")));
@property (readonly) int8_t CMD_XMW_RAW_OFF __attribute__((swift_name("CMD_XMW_RAW_OFF")));
@property (readonly) int8_t CMD_XMW_RAW_ON __attribute__((swift_name("CMD_XMW_RAW_ON")));
@property (readonly) int8_t CMD_XMW_READ_CLASSIC_MAC __attribute__((swift_name("CMD_XMW_READ_CLASSIC_MAC")));
@property (readonly) int8_t CMD_XMW_READ_SN __attribute__((swift_name("CMD_XMW_READ_SN")));
@property (readonly) int8_t CMD_XMW_WRITE_SN __attribute__((swift_name("CMD_XMW_WRITE_SN")));
@property (readonly) int8_t RESP_XMW_READ_CLASSIC_MAC __attribute__((swift_name("RESP_XMW_READ_CLASSIC_MAC")));
@property (readonly) int8_t RESP_XMW_READ_SN __attribute__((swift_name("RESP_XMW_READ_SN")));
@property (readonly) int8_t RESP_XMW_WRITE_SN __attribute__((swift_name("RESP_XMW_WRITE_SN")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 🌟 XMW (MindWave / xpain / TGAM 系列) 专属 20 字节二进制通信协议
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)xmwProtocol __attribute__((swift_name("init()")));

/**
 * 构建标准 20 字节 XMW 指令包
 * @param cmdCode 指令码 (如 0xF6 进入 OTA, 0xF4 读取 SN 等)
 * @param params 参数列表 (最多 16 字节)
 * @return 完整 20 字节带有 CheckSum 校验的指令包
 */
- (Zkbrain_parserKotlinByteArray *)buildCommandCmdCode:(int8_t)cmdCode params:(Zkbrain_parserKotlinByteArray *)params __attribute__((swift_name("buildCommand(cmdCode:params:)")));

/**
 * 兼容别名：构建 20 字节 XMW 指令包
 */
- (Zkbrain_parserKotlinByteArray *)buildXmwCommandCmdCode:(int8_t)cmdCode params:(Zkbrain_parserKotlinByteArray *)params __attribute__((swift_name("buildXmwCommand(cmdCode:params:)")));

/**
 * 解析经典蓝牙 MAC 地址 (支持 0x77 标准帧 6 字节二进制、ASCII 字符串回传以及 0xFD 直发短包)
 * 转换为标准冒号分隔的大写 MAC 格式 "AA:BB:CC:DD:EE:FF"
 */
- (NSString * _Nullable)parseClassicMacBytes:(Zkbrain_parserKotlinByteArray *)bytes __attribute__((swift_name("parseClassicMac(bytes:)")));
@end


/**
 * 跨平台纯 Kotlin 高性能 AES-256-GCM 可认证加密器
 * 100% 严格对齐 Python aes_gcm_cipher(1).py 与 NIST SP 800-38D 标准规范
 * 物理封包结构:
 * ┌──────────┬───────────────────────┬──────────┐
 * │ IV (12B) │ Ciphertext (variable) │ Tag (16B)│
 * └──────────┴───────────────────────┴──────────┘
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("AESGCMCipher")))
@interface Zkbrain_parserAESGCMCipher : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserAESGCMCipher *shared __attribute__((swift_name("shared")));
@property (readonly) int32_t IV_SIZE __attribute__((swift_name("IV_SIZE")));
@property (readonly) int32_t KEY_SIZE __attribute__((swift_name("KEY_SIZE")));
@property (readonly) int32_t TAG_SIZE __attribute__((swift_name("TAG_SIZE")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 跨平台纯 Kotlin 高性能 AES-256-GCM 可认证加密器
 * 100% 严格对齐 Python aes_gcm_cipher(1).py 与 NIST SP 800-38D 标准规范
 * 物理封包结构:
 * ┌──────────┬───────────────────────┬──────────┐
 * │ IV (12B) │ Ciphertext (variable) │ Tag (16B)│
 * └──────────┴───────────────────────┴──────────┘
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)aESGCMCipher __attribute__((swift_name("init()")));

/**
 * 内存级解密
 * @param data 待解密字节包: [IV (12B)] + [Ciphertext] + [Tag (16B)]
 * @param key 16/24/32 字节 AES 密钥
 * @return 解密后的明文字节
 * @throws IllegalArgumentException 当数据过短或防篡改校验失败时抛出
 */
- (Zkbrain_parserKotlinByteArray *)decryptBytesData:(Zkbrain_parserKotlinByteArray *)data key:(Zkbrain_parserKotlinByteArray *)key __attribute__((swift_name("decryptBytes(data:key:)")));

/**
 * 内存级加密
 * @param plaintext 明文字节流
 * @param key 16/24/32 字节 AES 密钥
 * @param customIv 可选指定 12 字节 IV
 * @return 格式: [IV (12B)] + [Ciphertext] + [Tag (16B)]
 */
- (Zkbrain_parserKotlinByteArray *)encryptBytesPlaintext:(Zkbrain_parserKotlinByteArray *)plaintext key:(Zkbrain_parserKotlinByteArray *)key customIv:(Zkbrain_parserKotlinByteArray * _Nullable)customIv __attribute__((swift_name("encryptBytes(plaintext:key:customIv:)")));

/**
 * 生成密码学安全的 256 位 (32 字节) 随机 AES 密钥
 */
- (Zkbrain_parserKotlinByteArray *)generateKey __attribute__((swift_name("generateKey()")));

/**
 * 智能密钥解析 (支持 64 位 Hex 字符串、普通字符串或 SHA-256 格式化)
 */
- (Zkbrain_parserKotlinByteArray *)parseKeyKeyInput:(NSString *)keyInput __attribute__((swift_name("parseKey(keyInput:)")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("AbnormalFpsRecord")))
@interface Zkbrain_parserAbnormalFpsRecord : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserAbnormalFpsRecordCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) int32_t expectedFps __attribute__((swift_name("expectedFps")));
@property (readonly) int32_t fps __attribute__((swift_name("fps")));
@property (readonly) int32_t secondOffset __attribute__((swift_name("secondOffset")));
- (instancetype)initWithSecondOffset:(int32_t)secondOffset fps:(int32_t)fps expectedFps:(int32_t)expectedFps __attribute__((swift_name("init(secondOffset:fps:expectedFps:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserAbnormalFpsRecord *)doCopySecondOffset:(int32_t)secondOffset fps:(int32_t)fps expectedFps:(int32_t)expectedFps __attribute__((swift_name("doCopy(secondOffset:fps:expectedFps:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("AbnormalFpsRecord.Companion")))
@interface Zkbrain_parserAbnormalFpsRecordCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserAbnormalFpsRecordCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 可复用基线数据包 (支持 JSON 序列化缓存到宿主本地存储，供后续多次任务直接挂载拼接封包)
 *
 * 使用场景：受试者只需执行一次静息基线采集并获得 [BaselineBundle]，后续进行多轮专注/认知任务测量时，
 * 通过 `ZKBrainCloudRecordManager.shared.attachBaseline(bundle)` 或启动参数 `attachedBaseline` 直接引入，
 * 封包时自动在时间轴前端无缝拼接至 `eeg_raw.csv`、`eeg_bands.csv`、`events.csv` 三张核心数据表。
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselineBundle")))
@interface Zkbrain_parserBaselineBundle : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserBaselineBundleCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSArray<NSString *> *bandsData __attribute__((swift_name("bandsData")));
@property (readonly) NSArray<NSString *> *bandsRows __attribute__((swift_name("bandsRows")));
@property (readonly) NSString *baselineId __attribute__((swift_name("baselineId")));
@property (readonly) NSString *calibratedAt __attribute__((swift_name("calibratedAt")));
@property (readonly) NSString *condition __attribute__((swift_name("condition")));
@property (readonly) int32_t durationSeconds __attribute__((swift_name("durationSeconds")));
@property (readonly) int32_t effectiveDurationSeconds __attribute__((swift_name("effectiveDurationSeconds")));
@property (readonly) NSArray<NSString *> *rawRows __attribute__((swift_name("rawRows")));
@property (readonly) NSArray<Zkbrain_parserDouble *> *rawSamples __attribute__((swift_name("rawSamples")));
@property (readonly) int32_t sampleRate __attribute__((swift_name("sampleRate")));
@property (readonly) NSString *sn __attribute__((swift_name("sn")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithBaselineId:(NSString *)baselineId userId:(NSString *)userId sn:(NSString *)sn condition:(NSString *)condition sampleRate:(int32_t)sampleRate durationSeconds:(int32_t)durationSeconds effectiveDurationSeconds:(int32_t)effectiveDurationSeconds calibratedAt:(NSString *)calibratedAt rawRows:(NSArray<NSString *> *)rawRows bandsRows:(NSArray<NSString *> *)bandsRows rawSamples:(NSArray<Zkbrain_parserDouble *> *)rawSamples bandsData:(NSArray<NSString *> *)bandsData __attribute__((swift_name("init(baselineId:userId:sn:condition:sampleRate:durationSeconds:effectiveDurationSeconds:calibratedAt:rawRows:bandsRows:rawSamples:bandsData:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBaselineBundle *)doCopyBaselineId:(NSString *)baselineId userId:(NSString *)userId sn:(NSString *)sn condition:(NSString *)condition sampleRate:(int32_t)sampleRate durationSeconds:(int32_t)durationSeconds effectiveDurationSeconds:(int32_t)effectiveDurationSeconds calibratedAt:(NSString *)calibratedAt rawRows:(NSArray<NSString *> *)rawRows bandsRows:(NSArray<NSString *> *)bandsRows rawSamples:(NSArray<Zkbrain_parserDouble *> *)rawSamples bandsData:(NSArray<NSString *> *)bandsData __attribute__((swift_name("doCopy(baselineId:userId:sn:condition:sampleRate:durationSeconds:effectiveDurationSeconds:calibratedAt:rawRows:bandsRows:rawSamples:bandsData:)")));

/**
 * 可复用基线数据包 (支持 JSON 序列化缓存到宿主本地存储，供后续多次任务直接挂载拼接封包)
 *
 * 使用场景：受试者只需执行一次静息基线采集并获得 [BaselineBundle]，后续进行多轮专注/认知任务测量时，
 * 通过 `ZKBrainCloudRecordManager.shared.attachBaseline(bundle)` 或启动参数 `attachedBaseline` 直接引入，
 * 封包时自动在时间轴前端无缝拼接至 `eeg_raw.csv`、`eeg_bands.csv`、`events.csv` 三张核心数据表。
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 可复用基线数据包 (支持 JSON 序列化缓存到宿主本地存储，供后续多次任务直接挂载拼接封包)
 *
 * 使用场景：受试者只需执行一次静息基线采集并获得 [BaselineBundle]，后续进行多轮专注/认知任务测量时，
 * 通过 `ZKBrainCloudRecordManager.shared.attachBaseline(bundle)` 或启动参数 `attachedBaseline` 直接引入，
 * 封包时自动在时间轴前端无缝拼接至 `eeg_raw.csv`、`eeg_bands.csv`、`events.csv` 三张核心数据表。
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 可复用基线数据包 (支持 JSON 序列化缓存到宿主本地存储，供后续多次任务直接挂载拼接封包)
 *
 * 使用场景：受试者只需执行一次静息基线采集并获得 [BaselineBundle]，后续进行多轮专注/认知任务测量时，
 * 通过 `ZKBrainCloudRecordManager.shared.attachBaseline(bundle)` 或启动参数 `attachedBaseline` 直接引入，
 * 封包时自动在时间轴前端无缝拼接至 `eeg_raw.csv`、`eeg_bands.csv`、`events.csv` 三张核心数据表。
 */
- (NSString *)description __attribute__((swift_name("description()")));

/** 兼容微信小程序与外部 JSON 载荷的 1Hz 频段行数组 */

/** 基线 1Hz 频段特征 CSV 数据行 (不含表头，16 列标准格式) */

/** 基线物理总时长（秒） */

/** 基线有效时长（秒，计入 signal <= 100 的有效采样点） */

/** 基线原始波形 CSV 数据行 (不含表头，格式: timestamp_ms,sample_index,Fp1) */

/** 兼容微信小程序与外部 JSON 载荷的高频采样点数组 (如 [12.0, 15.0, ...]) */
@end


/**
 * 可复用基线数据包 (支持 JSON 序列化缓存到宿主本地存储，供后续多次任务直接挂载拼接封包)
 *
 * 使用场景：受试者只需执行一次静息基线采集并获得 [BaselineBundle]，后续进行多轮专注/认知任务测量时，
 * 通过 `ZKBrainCloudRecordManager.shared.attachBaseline(bundle)` 或启动参数 `attachedBaseline` 直接引入，
 * 封包时自动在时间轴前端无缝拼接至 `eeg_raw.csv`、`eeg_bands.csv`、`events.csv` 三张核心数据表。
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselineBundle.Companion")))
@interface Zkbrain_parserBaselineBundleCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserBaselineBundleCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 可复用基线数据包 (支持 JSON 序列化缓存到宿主本地存储，供后续多次任务直接挂载拼接封包)
 *
 * 使用场景：受试者只需执行一次静息基线采集并获得 [BaselineBundle]，后续进行多轮专注/认知任务测量时，
 * 通过 `ZKBrainCloudRecordManager.shared.attachBaseline(bundle)` 或启动参数 `attachedBaseline` 直接引入，
 * 封包时自动在时间轴前端无缝拼接至 `eeg_raw.csv`、`eeg_bands.csv`、`events.csv` 三张核心数据表。
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 可复用基线数据包 (支持 JSON 序列化缓存到宿主本地存储，供后续多次任务直接挂载拼接封包)
 *
 * 使用场景：受试者只需执行一次静息基线采集并获得 [BaselineBundle]，后续进行多轮专注/认知任务测量时，
 * 通过 `ZKBrainCloudRecordManager.shared.attachBaseline(bundle)` 或启动参数 `attachedBaseline` 直接引入，
 * 封包时自动在时间轴前端无缝拼接至 `eeg_raw.csv`、`eeg_bands.csv`、`events.csv` 三张核心数据表。
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselineOptions")))
@interface Zkbrain_parserBaselineOptions : Zkbrain_parserBase
@property (readonly) NSString *condition __attribute__((swift_name("condition")));
- (instancetype)initWithCondition:(NSString *)condition __attribute__((swift_name("init(condition:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBaselineOptions *)doCopyCondition:(NSString *)condition __attribute__((swift_name("doCopy(condition:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 基线缝合与提取处理结果模型
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("BaselineStitchOutcome")))
@interface Zkbrain_parserBaselineStitchOutcome : Zkbrain_parserBase
@property (readonly) int32_t baselineDurationSeconds __attribute__((swift_name("baselineDurationSeconds")));
@property (readonly) Zkbrain_parserBaselineBundle * _Nullable exportedBundle __attribute__((swift_name("exportedBundle")));
@property (readonly) BOOL hasBaseline __attribute__((swift_name("hasBaseline")));
@property (readonly) BOOL isBaselineReused __attribute__((swift_name("isBaselineReused")));
@property (readonly) int64_t totalDurationSeconds __attribute__((swift_name("totalDurationSeconds")));
- (instancetype)initWithHasBaseline:(BOOL)hasBaseline isBaselineReused:(BOOL)isBaselineReused baselineDurationSeconds:(int32_t)baselineDurationSeconds totalDurationSeconds:(int64_t)totalDurationSeconds exportedBundle:(Zkbrain_parserBaselineBundle * _Nullable)exportedBundle __attribute__((swift_name("init(hasBaseline:isBaselineReused:baselineDurationSeconds:totalDurationSeconds:exportedBundle:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserBaselineStitchOutcome *)doCopyHasBaseline:(BOOL)hasBaseline isBaselineReused:(BOOL)isBaselineReused baselineDurationSeconds:(int32_t)baselineDurationSeconds totalDurationSeconds:(int64_t)totalDurationSeconds exportedBundle:(Zkbrain_parserBaselineBundle * _Nullable)exportedBundle __attribute__((swift_name("doCopy(hasBaseline:isBaselineReused:baselineDurationSeconds:totalDurationSeconds:exportedBundle:)")));

/**
 * 基线缝合与提取处理结果模型
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 基线缝合与提取处理结果模型
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 基线缝合与提取处理结果模型
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 5.2 用户云端基线上传结果 (POST /baseline/init -> Presigned POST -> POST /baseline)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("CloudBaselineUploadResult")))
@interface Zkbrain_parserCloudBaselineUploadResult : Zkbrain_parserBase
@property (readonly) int32_t acceptedStatus __attribute__((swift_name("acceptedStatus")));
@property (readonly) NSString *deviceModel __attribute__((swift_name("deviceModel")));
@property (readonly) NSString *fileKey __attribute__((swift_name("fileKey")));
@property (readonly) NSString *sdkVersion __attribute__((swift_name("sdkVersion")));
@property (readonly) Zkbrain_parserUserBaselineResponseData * _Nullable userBaseline __attribute__((swift_name("userBaseline")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithUserId:(NSString *)userId fileKey:(NSString *)fileKey deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion acceptedStatus:(int32_t)acceptedStatus userBaseline:(Zkbrain_parserUserBaselineResponseData * _Nullable)userBaseline __attribute__((swift_name("init(userId:fileKey:deviceModel:sdkVersion:acceptedStatus:userBaseline:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserCloudBaselineUploadResult *)doCopyUserId:(NSString *)userId fileKey:(NSString *)fileKey deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion acceptedStatus:(int32_t)acceptedStatus userBaseline:(Zkbrain_parserUserBaselineResponseData * _Nullable)userBaseline __attribute__((swift_name("doCopy(userId:fileKey:deviceModel:sdkVersion:acceptedStatus:userBaseline:)")));

/**
 * 5.2 用户云端基线上传结果 (POST /baseline/init -> Presigned POST -> POST /baseline)
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 5.2 用户云端基线上传结果 (POST /baseline/init -> Presigned POST -> POST /baseline)
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 5.2 用户云端基线上传结果 (POST /baseline/init -> Presigned POST -> POST /baseline)
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 云端 SDK 操作统一反馈状态 (面向客户全局订阅“正在请求中 / 成功 / 异常提示”)
 */
__attribute__((swift_name("CloudOperationState")))
@interface Zkbrain_parserCloudOperationState : Zkbrain_parserBase
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("CloudOperationState.Error")))
@interface Zkbrain_parserCloudOperationStateError : Zkbrain_parserCloudOperationState
@property (readonly) NSString *action __attribute__((swift_name("action")));
@property (readonly) NSString *code __attribute__((swift_name("code")));
@property (readonly) NSString *message __attribute__((swift_name("message")));
- (instancetype)initWithAction:(NSString *)action code:(NSString *)code message:(NSString *)message __attribute__((swift_name("init(action:code:message:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserCloudOperationStateError *)doCopyAction:(NSString *)action code:(NSString *)code message:(NSString *)message __attribute__((swift_name("doCopy(action:code:message:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("CloudOperationState.Idle")))
@interface Zkbrain_parserCloudOperationStateIdle : Zkbrain_parserCloudOperationState
@property (class, readonly, getter=shared) Zkbrain_parserCloudOperationStateIdle *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)idle __attribute__((swift_name("init()")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("CloudOperationState.Loading")))
@interface Zkbrain_parserCloudOperationStateLoading : Zkbrain_parserCloudOperationState
@property (readonly) NSString *action __attribute__((swift_name("action")));
@property (readonly) NSString *message __attribute__((swift_name("message")));
@property (readonly) Zkbrain_parserFloat * _Nullable progress __attribute__((swift_name("progress")));
- (instancetype)initWithAction:(NSString *)action message:(NSString *)message progress:(Zkbrain_parserFloat * _Nullable)progress __attribute__((swift_name("init(action:message:progress:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserCloudOperationStateLoading *)doCopyAction:(NSString *)action message:(NSString *)message progress:(Zkbrain_parserFloat * _Nullable)progress __attribute__((swift_name("doCopy(action:message:progress:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("CloudOperationState.Success")))
@interface Zkbrain_parserCloudOperationStateSuccess : Zkbrain_parserCloudOperationState
@property (readonly) NSString *action __attribute__((swift_name("action")));
@property (readonly) NSString *message __attribute__((swift_name("message")));
- (instancetype)initWithAction:(NSString *)action message:(NSString *)message __attribute__((swift_name("init(action:message:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserCloudOperationStateSuccess *)doCopyAction:(NSString *)action message:(NSString *)message __attribute__((swift_name("doCopy(action:message:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 云端录制与分析结果
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("CloudRecordExecutionResult")))
@interface Zkbrain_parserCloudRecordExecutionResult : Zkbrain_parserBase
@property (readonly) Zkbrain_parserSessionDetailResponseData * _Nullable analysisResult __attribute__((swift_name("analysisResult")));
@property (readonly) Zkbrain_parserBaselineBundle * _Nullable baselineBundle __attribute__((swift_name("baselineBundle")));
@property (readonly) int32_t baselineDurationSeconds __attribute__((swift_name("baselineDurationSeconds")));
@property (readonly) Zkbrain_parserCloudBaselineUploadResult * _Nullable cloudBaselineResult __attribute__((swift_name("cloudBaselineResult")));
@property (readonly) NSString *encryptedFilePath __attribute__((swift_name("encryptedFilePath")));
@property (readonly) NSString *fileSignature __attribute__((swift_name("fileSignature")));
@property (readonly) int32_t fileSizeBytes __attribute__((swift_name("fileSizeBytes")));
@property (readonly) BOOL hasBaseline __attribute__((swift_name("hasBaseline")));
@property (readonly) BOOL isBaselineReused __attribute__((swift_name("isBaselineReused")));
@property (readonly) BOOL isOfflineSession __attribute__((swift_name("isOfflineSession")));
@property (readonly) NSString *sessionId __attribute__((swift_name("sessionId")));
@property (readonly) BOOL sessionStarted __attribute__((swift_name("sessionStarted")));
@property (readonly) NSString *sn __attribute__((swift_name("sn")));
@property (readonly) BOOL uploadSuccess __attribute__((swift_name("uploadSuccess")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithSessionId:(NSString *)sessionId userId:(NSString *)userId sn:(NSString *)sn encryptedFilePath:(NSString *)encryptedFilePath fileSizeBytes:(int32_t)fileSizeBytes uploadSuccess:(BOOL)uploadSuccess sessionStarted:(BOOL)sessionStarted analysisResult:(Zkbrain_parserSessionDetailResponseData * _Nullable)analysisResult hasBaseline:(BOOL)hasBaseline isBaselineReused:(BOOL)isBaselineReused baselineDurationSeconds:(int32_t)baselineDurationSeconds baselineBundle:(Zkbrain_parserBaselineBundle * _Nullable)baselineBundle isOfflineSession:(BOOL)isOfflineSession fileSignature:(NSString *)fileSignature cloudBaselineResult:(Zkbrain_parserCloudBaselineUploadResult * _Nullable)cloudBaselineResult __attribute__((swift_name("init(sessionId:userId:sn:encryptedFilePath:fileSizeBytes:uploadSuccess:sessionStarted:analysisResult:hasBaseline:isBaselineReused:baselineDurationSeconds:baselineBundle:isOfflineSession:fileSignature:cloudBaselineResult:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserCloudRecordExecutionResult *)doCopySessionId:(NSString *)sessionId userId:(NSString *)userId sn:(NSString *)sn encryptedFilePath:(NSString *)encryptedFilePath fileSizeBytes:(int32_t)fileSizeBytes uploadSuccess:(BOOL)uploadSuccess sessionStarted:(BOOL)sessionStarted analysisResult:(Zkbrain_parserSessionDetailResponseData * _Nullable)analysisResult hasBaseline:(BOOL)hasBaseline isBaselineReused:(BOOL)isBaselineReused baselineDurationSeconds:(int32_t)baselineDurationSeconds baselineBundle:(Zkbrain_parserBaselineBundle * _Nullable)baselineBundle isOfflineSession:(BOOL)isOfflineSession fileSignature:(NSString *)fileSignature cloudBaselineResult:(Zkbrain_parserCloudBaselineUploadResult * _Nullable)cloudBaselineResult __attribute__((swift_name("doCopy(sessionId:userId:sn:encryptedFilePath:fileSizeBytes:uploadSuccess:sessionStarted:analysisResult:hasBaseline:isBaselineReused:baselineDurationSeconds:baselineBundle:isOfflineSession:fileSignature:cloudBaselineResult:)")));

/**
 * 云端录制与分析结果
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 云端录制与分析结果
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 云端录制与分析结果
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 云端录制启动配置项
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("CloudRecordStartParams")))
@interface Zkbrain_parserCloudRecordStartParams : Zkbrain_parserBase
@property (readonly) NSString * _Nullable actualFileName __attribute__((swift_name("actualFileName")));
@property (readonly) BOOL allowOfflineStart __attribute__((swift_name("allowOfflineStart")));
@property (readonly) Zkbrain_parserBaselineBundle * _Nullable attachedBaseline __attribute__((swift_name("attachedBaseline")));
@property (readonly) BOOL autoCheckCloudBaseline __attribute__((swift_name("autoCheckCloudBaseline")));
@property (readonly) BOOL autoRegisterDevice __attribute__((swift_name("autoRegisterDevice")));
@property (readonly) BOOL baselineOnly __attribute__((swift_name("baselineOnly")));
@property (readonly) BOOL clearAttachedBaselineAfterFinish __attribute__((swift_name("clearAttachedBaselineAfterFinish")));
@property (readonly) BOOL deferSessionInit __attribute__((swift_name("deferSessionInit")));
@property (readonly) NSString * _Nullable deviceModel __attribute__((swift_name("deviceModel")));
@property (readonly) NSString * _Nullable fileName __attribute__((swift_name("fileName")));
@property (readonly) NSString * _Nullable filename __attribute__((swift_name("filename")));
@property (readonly) BOOL forceRestart __attribute__((swift_name("forceRestart")));
@property (readonly) Zkbrain_parserBoolean * _Nullable hasCloudBaseline __attribute__((swift_name("hasCloudBaseline")));
@property (readonly) int32_t minSessionUploadBytes __attribute__((swift_name("minSessionUploadBytes")));
@property (readonly) Zkbrain_parserRecordQualityConfig * _Nullable qualityConfig __attribute__((swift_name("qualityConfig")));
@property (readonly) BOOL requireDeviceConnected __attribute__((swift_name("requireDeviceConnected")));
@property (readonly) int32_t sampleRate __attribute__((swift_name("sampleRate")));
@property (readonly) NSString *scene __attribute__((swift_name("scene")));
@property (readonly) NSString *sdkVersion __attribute__((swift_name("sdkVersion")));
@property (readonly) NSString * _Nullable sn __attribute__((swift_name("sn")));
@property (readonly) NSString *taskType __attribute__((swift_name("taskType")));
@property (readonly) BOOL uploadBaselineToCloud __attribute__((swift_name("uploadBaselineToCloud")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithUserId:(NSString *)userId sn:(NSString * _Nullable)sn scene:(NSString *)scene taskType:(NSString *)taskType fileName:(NSString * _Nullable)fileName filename:(NSString * _Nullable)filename sampleRate:(int32_t)sampleRate autoRegisterDevice:(BOOL)autoRegisterDevice qualityConfig:(Zkbrain_parserRecordQualityConfig * _Nullable)qualityConfig forceRestart:(BOOL)forceRestart requireDeviceConnected:(BOOL)requireDeviceConnected attachedBaseline:(Zkbrain_parserBaselineBundle * _Nullable)attachedBaseline clearAttachedBaselineAfterFinish:(BOOL)clearAttachedBaselineAfterFinish allowOfflineStart:(BOOL)allowOfflineStart deferSessionInit:(BOOL)deferSessionInit uploadBaselineToCloud:(BOOL)uploadBaselineToCloud baselineOnly:(BOOL)baselineOnly deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString *)sdkVersion hasCloudBaseline:(Zkbrain_parserBoolean * _Nullable)hasCloudBaseline autoCheckCloudBaseline:(BOOL)autoCheckCloudBaseline minSessionUploadBytes:(int32_t)minSessionUploadBytes __attribute__((swift_name("init(userId:sn:scene:taskType:fileName:filename:sampleRate:autoRegisterDevice:qualityConfig:forceRestart:requireDeviceConnected:attachedBaseline:clearAttachedBaselineAfterFinish:allowOfflineStart:deferSessionInit:uploadBaselineToCloud:baselineOnly:deviceModel:sdkVersion:hasCloudBaseline:autoCheckCloudBaseline:minSessionUploadBytes:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserCloudRecordStartParams *)doCopyUserId:(NSString *)userId sn:(NSString * _Nullable)sn scene:(NSString *)scene taskType:(NSString *)taskType fileName:(NSString * _Nullable)fileName filename:(NSString * _Nullable)filename sampleRate:(int32_t)sampleRate autoRegisterDevice:(BOOL)autoRegisterDevice qualityConfig:(Zkbrain_parserRecordQualityConfig * _Nullable)qualityConfig forceRestart:(BOOL)forceRestart requireDeviceConnected:(BOOL)requireDeviceConnected attachedBaseline:(Zkbrain_parserBaselineBundle * _Nullable)attachedBaseline clearAttachedBaselineAfterFinish:(BOOL)clearAttachedBaselineAfterFinish allowOfflineStart:(BOOL)allowOfflineStart deferSessionInit:(BOOL)deferSessionInit uploadBaselineToCloud:(BOOL)uploadBaselineToCloud baselineOnly:(BOOL)baselineOnly deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString *)sdkVersion hasCloudBaseline:(Zkbrain_parserBoolean * _Nullable)hasCloudBaseline autoCheckCloudBaseline:(BOOL)autoCheckCloudBaseline minSessionUploadBytes:(int32_t)minSessionUploadBytes __attribute__((swift_name("doCopy(userId:sn:scene:taskType:fileName:filename:sampleRate:autoRegisterDevice:qualityConfig:forceRestart:requireDeviceConnected:attachedBaseline:clearAttachedBaselineAfterFinish:allowOfflineStart:deferSessionInit:uploadBaselineToCloud:baselineOnly:deviceModel:sdkVersion:hasCloudBaseline:autoCheckCloudBaseline:minSessionUploadBytes:)")));

/**
 * 云端录制启动配置项
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 云端录制启动配置项
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 云端录制启动配置项
 */
- (NSString *)description __attribute__((swift_name("description()")));

/** 为 true 且 [hasCloudBaseline] 为 null 时，开录前自动调用 /baseline 核验云端是否已有基线 */

/**
 * 声明该用户云端是否已存在有效基线：
 * - true：云端已有基线，本次训练/测评任务免采基线（仅需满足任务有效时长 >= 60s），且不重复拼接本地基线；
 * - false：云端无基线，按需走本地基线采集或挂载；
 * - null：由 SDK 自动依据本地云端基线缓存或 [autoCheckCloudBaseline] 探测结果判定。
 */

/** 训练会话上传包最小体积保障（默认 307200 = 300 KB，对齐 API 文档 5.3.2 预签名上传 300KB~10MB 限制） */
@end


/**
 * 脑电频段质量采样快照 (1Hz)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("EegQualitySample")))
@interface Zkbrain_parserEegQualitySample : Zkbrain_parserBase
@property (readonly) BOOL isEffective __attribute__((swift_name("isEffective")));
@property (readonly) int32_t signal __attribute__((swift_name("signal")));
@property (readonly) int64_t timelineMs __attribute__((swift_name("timelineMs")));
- (instancetype)initWithTimelineMs:(int64_t)timelineMs signal:(int32_t)signal __attribute__((swift_name("init(timelineMs:signal:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserEegQualitySample *)doCopyTimelineMs:(int64_t)timelineMs signal:(int32_t)signal __attribute__((swift_name("doCopy(timelineMs:signal:)")));

/**
 * 脑电频段质量采样快照 (1Hz)
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 脑电频段质量采样快照 (1Hz)
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 脑电频段质量采样快照 (1Hz)
 */
- (NSString *)description __attribute__((swift_name("description()")));

/** 当信号质量在 100 及以内 (signal in 0..100) 时视为有效脑电数据 */
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("EnvelopeResult")))
@interface Zkbrain_parserEnvelopeResult : Zkbrain_parserBase
@property (readonly) NSString *encryptedAesKeyBase64 __attribute__((swift_name("encryptedAesKeyBase64")));
@property (readonly) Zkbrain_parserKotlinByteArray *encryptedZipBytes __attribute__((swift_name("encryptedZipBytes")));
@property (readonly) NSString *ivBase64 __attribute__((swift_name("ivBase64")));
- (instancetype)initWithEncryptedZipBytes:(Zkbrain_parserKotlinByteArray *)encryptedZipBytes encryptedAesKeyBase64:(NSString *)encryptedAesKeyBase64 ivBase64:(NSString *)ivBase64 __attribute__((swift_name("init(encryptedZipBytes:encryptedAesKeyBase64:ivBase64:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserEnvelopeResult *)doCopyEncryptedZipBytes:(Zkbrain_parserKotlinByteArray *)encryptedZipBytes encryptedAesKeyBase64:(NSString *)encryptedAesKeyBase64 ivBase64:(NSString *)ivBase64 __attribute__((swift_name("doCopy(encryptedZipBytes:encryptedAesKeyBase64:ivBase64:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("EventOptions")))
@interface Zkbrain_parserEventOptions : Zkbrain_parserBase
@property (readonly) int32_t eventCode __attribute__((swift_name("eventCode")));
@property (readonly) NSString *eventName __attribute__((swift_name("eventName")));
@property (readonly) NSDictionary<NSString *, NSString *> * _Nullable extra __attribute__((swift_name("extra")));
- (instancetype)initWithEventName:(NSString *)eventName eventCode:(int32_t)eventCode extra:(NSDictionary<NSString *, NSString *> * _Nullable)extra __attribute__((swift_name("init(eventName:eventCode:extra:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserEventOptions *)doCopyEventName:(NSString *)eventName eventCode:(int32_t)eventCode extra:(NSDictionary<NSString *, NSString *> * _Nullable)extra __attribute__((swift_name("doCopy(eventName:eventCode:extra:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("EventRecord")))
@interface Zkbrain_parserEventRecord : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserEventRecordCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) int32_t eventCode __attribute__((swift_name("eventCode")));
@property (readonly) NSString *eventName __attribute__((swift_name("eventName")));
@property (readonly) NSString *eventType __attribute__((swift_name("eventType")));
@property (readonly) NSString *extra __attribute__((swift_name("extra")));
@property (readonly) int64_t timestampMs __attribute__((swift_name("timestampMs")));
- (instancetype)initWithTimestampMs:(int64_t)timestampMs eventType:(NSString *)eventType eventName:(NSString *)eventName eventCode:(int32_t)eventCode extra:(NSString *)extra __attribute__((swift_name("init(timestampMs:eventType:eventName:eventCode:extra:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserEventRecord *)doCopyTimestampMs:(int64_t)timestampMs eventType:(NSString *)eventType eventName:(NSString *)eventName eventCode:(int32_t)eventCode extra:(NSString *)extra __attribute__((swift_name("doCopy(timestampMs:eventType:eventName:eventCode:extra:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)toCsvRow __attribute__((swift_name("toCsvRow()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("EventRecord.Companion")))
@interface Zkbrain_parserEventRecordCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserEventRecordCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("FinishRecordOptions")))
@interface Zkbrain_parserFinishRecordOptions : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserFinishRecordOptionsCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) Zkbrain_parserBaselineBundle * _Nullable baselineData __attribute__((swift_name("baselineData")));
@property (readonly) NSString * _Nullable baselineFileName __attribute__((swift_name("baselineFileName")));
@property (readonly) NSString * _Nullable baselineId __attribute__((swift_name("baselineId")));
@property (readonly) Zkbrain_parserBoolean * _Nullable isEncrypted __attribute__((swift_name("isEncrypted")));
- (instancetype)initWithBaselineData:(Zkbrain_parserBaselineBundle * _Nullable)baselineData baselineFileName:(NSString * _Nullable)baselineFileName baselineId:(NSString * _Nullable)baselineId isEncrypted:(Zkbrain_parserBoolean * _Nullable)isEncrypted __attribute__((swift_name("init(baselineData:baselineFileName:baselineId:isEncrypted:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserFinishRecordOptions *)doCopyBaselineData:(Zkbrain_parserBaselineBundle * _Nullable)baselineData baselineFileName:(NSString * _Nullable)baselineFileName baselineId:(NSString * _Nullable)baselineId isEncrypted:(Zkbrain_parserBoolean * _Nullable)isEncrypted __attribute__((swift_name("doCopy(baselineData:baselineFileName:baselineId:isEncrypted:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("FinishRecordOptions.Companion")))
@interface Zkbrain_parserFinishRecordOptionsCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserFinishRecordOptionsCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 基线缝合执行结果
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("LocalBaselineStitchResult")))
@interface Zkbrain_parserLocalBaselineStitchResult : Zkbrain_parserBase
@property (readonly) Zkbrain_parserBaselineBundle * _Nullable baselineBundle __attribute__((swift_name("baselineBundle")));
@property (readonly) int64_t baselineDurationSecs __attribute__((swift_name("baselineDurationSecs")));
@property (readonly) BOOL hasBaseline __attribute__((swift_name("hasBaseline")));
@property (readonly) int64_t totalDurationSecs __attribute__((swift_name("totalDurationSecs")));
- (instancetype)initWithHasBaseline:(BOOL)hasBaseline baselineDurationSecs:(int64_t)baselineDurationSecs totalDurationSecs:(int64_t)totalDurationSecs baselineBundle:(Zkbrain_parserBaselineBundle * _Nullable)baselineBundle __attribute__((swift_name("init(hasBaseline:baselineDurationSecs:totalDurationSecs:baselineBundle:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserLocalBaselineStitchResult *)doCopyHasBaseline:(BOOL)hasBaseline baselineDurationSecs:(int64_t)baselineDurationSecs totalDurationSecs:(int64_t)totalDurationSecs baselineBundle:(Zkbrain_parserBaselineBundle * _Nullable)baselineBundle __attribute__((swift_name("doCopy(hasBaseline:baselineDurationSecs:totalDurationSecs:baselineBundle:)")));

/**
 * 基线缝合执行结果
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 基线缝合执行结果
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 基线缝合执行结果
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MetaJson")))
@interface Zkbrain_parserMetaJson : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserMetaJsonCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSArray<Zkbrain_parserAbnormalFpsRecord *> *abnormal_sample_rates __attribute__((swift_name("abnormal_sample_rates")));
@property (readonly) Zkbrain_parserLong * _Nullable baseline_effective_seconds __attribute__((swift_name("baseline_effective_seconds")));
@property (readonly) NSString * _Nullable baseline_id __attribute__((swift_name("baseline_id")));
@property (readonly) Zkbrain_parserBoolean * _Nullable baseline_reused __attribute__((swift_name("baseline_reused")));
@property (readonly) NSArray<NSString *> *channels __attribute__((swift_name("channels")));
@property (readonly) Zkbrain_parserMetaJsonDeviceInfo *device __attribute__((swift_name("device")));
@property (readonly) NSString * _Nullable device_model __attribute__((swift_name("device_model")));
@property (readonly) int64_t duration_seconds __attribute__((swift_name("duration_seconds")));
@property (readonly) NSString *eeg_unit __attribute__((swift_name("eeg_unit")));
@property (readonly) Zkbrain_parserLong * _Nullable effective_duration_seconds __attribute__((swift_name("effective_duration_seconds")));
@property (readonly) NSString *end_time __attribute__((swift_name("end_time")));
@property (readonly) Zkbrain_parserBoolean * _Nullable has_baseline __attribute__((swift_name("has_baseline")));
@property (readonly) int32_t measured_sample_rate __attribute__((swift_name("measured_sample_rate")));
@property (readonly) int32_t sample_rate __attribute__((swift_name("sample_rate")));
@property (readonly) NSArray<Zkbrain_parserInt *> *sample_rates_per_second __attribute__((swift_name("sample_rates_per_second")));
@property (readonly) NSString *scene __attribute__((swift_name("scene")));
@property (readonly) Zkbrain_parserMetaJsonSdkInfo *sdk __attribute__((swift_name("sdk")));
@property (readonly) NSString *session_id __attribute__((swift_name("session_id")));
@property (readonly) NSString *start_time __attribute__((swift_name("start_time")));
@property (readonly) Zkbrain_parserLong * _Nullable task_effective_seconds __attribute__((swift_name("task_effective_seconds")));
@property (readonly) NSString *task_type __attribute__((swift_name("task_type")));
@property (readonly) NSString *timestamp_unit __attribute__((swift_name("timestamp_unit")));
@property (readonly) NSString *user_uuid __attribute__((swift_name("user_uuid")));
- (instancetype)initWithSession_id:(NSString *)session_id user_uuid:(NSString *)user_uuid start_time:(NSString *)start_time end_time:(NSString *)end_time duration_seconds:(int64_t)duration_seconds sample_rate:(int32_t)sample_rate measured_sample_rate:(int32_t)measured_sample_rate sample_rates_per_second:(NSArray<Zkbrain_parserInt *> *)sample_rates_per_second abnormal_sample_rates:(NSArray<Zkbrain_parserAbnormalFpsRecord *> *)abnormal_sample_rates scene:(NSString *)scene task_type:(NSString *)task_type channels:(NSArray<NSString *> *)channels eeg_unit:(NSString *)eeg_unit timestamp_unit:(NSString *)timestamp_unit baseline_id:(NSString * _Nullable)baseline_id effective_duration_seconds:(Zkbrain_parserLong * _Nullable)effective_duration_seconds baseline_effective_seconds:(Zkbrain_parserLong * _Nullable)baseline_effective_seconds task_effective_seconds:(Zkbrain_parserLong * _Nullable)task_effective_seconds has_baseline:(Zkbrain_parserBoolean * _Nullable)has_baseline baseline_reused:(Zkbrain_parserBoolean * _Nullable)baseline_reused device_model:(NSString * _Nullable)device_model device:(Zkbrain_parserMetaJsonDeviceInfo *)device sdk:(Zkbrain_parserMetaJsonSdkInfo *)sdk __attribute__((swift_name("init(session_id:user_uuid:start_time:end_time:duration_seconds:sample_rate:measured_sample_rate:sample_rates_per_second:abnormal_sample_rates:scene:task_type:channels:eeg_unit:timestamp_unit:baseline_id:effective_duration_seconds:baseline_effective_seconds:task_effective_seconds:has_baseline:baseline_reused:device_model:device:sdk:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserMetaJson *)doCopySession_id:(NSString *)session_id user_uuid:(NSString *)user_uuid start_time:(NSString *)start_time end_time:(NSString *)end_time duration_seconds:(int64_t)duration_seconds sample_rate:(int32_t)sample_rate measured_sample_rate:(int32_t)measured_sample_rate sample_rates_per_second:(NSArray<Zkbrain_parserInt *> *)sample_rates_per_second abnormal_sample_rates:(NSArray<Zkbrain_parserAbnormalFpsRecord *> *)abnormal_sample_rates scene:(NSString *)scene task_type:(NSString *)task_type channels:(NSArray<NSString *> *)channels eeg_unit:(NSString *)eeg_unit timestamp_unit:(NSString *)timestamp_unit baseline_id:(NSString * _Nullable)baseline_id effective_duration_seconds:(Zkbrain_parserLong * _Nullable)effective_duration_seconds baseline_effective_seconds:(Zkbrain_parserLong * _Nullable)baseline_effective_seconds task_effective_seconds:(Zkbrain_parserLong * _Nullable)task_effective_seconds has_baseline:(Zkbrain_parserBoolean * _Nullable)has_baseline baseline_reused:(Zkbrain_parserBoolean * _Nullable)baseline_reused device_model:(NSString * _Nullable)device_model device:(Zkbrain_parserMetaJsonDeviceInfo *)device sdk:(Zkbrain_parserMetaJsonSdkInfo *)sdk __attribute__((swift_name("doCopy(session_id:user_uuid:start_time:end_time:duration_seconds:sample_rate:measured_sample_rate:sample_rates_per_second:abnormal_sample_rates:scene:task_type:channels:eeg_unit:timestamp_unit:baseline_id:effective_duration_seconds:baseline_effective_seconds:task_effective_seconds:has_baseline:baseline_reused:device_model:device:sdk:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MetaJson.Companion")))
@interface Zkbrain_parserMetaJsonCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserMetaJsonCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MetaJson.DeviceInfo")))
@interface Zkbrain_parserMetaJsonDeviceInfo : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserMetaJsonDeviceInfoCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *firmware_version __attribute__((swift_name("firmware_version")));
@property (readonly) NSString *mac __attribute__((swift_name("mac")));
@property (readonly) NSString *model __attribute__((swift_name("model")));
@property (readonly) NSString *sn __attribute__((swift_name("sn")));
- (instancetype)initWithSn:(NSString *)sn mac:(NSString *)mac model:(NSString *)model firmware_version:(NSString *)firmware_version __attribute__((swift_name("init(sn:mac:model:firmware_version:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserMetaJsonDeviceInfo *)doCopySn:(NSString *)sn mac:(NSString *)mac model:(NSString *)model firmware_version:(NSString *)firmware_version __attribute__((swift_name("doCopy(sn:mac:model:firmware_version:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MetaJson.DeviceInfoCompanion")))
@interface Zkbrain_parserMetaJsonDeviceInfoCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserMetaJsonDeviceInfoCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MetaJson.SdkInfo")))
@interface Zkbrain_parserMetaJsonSdkInfo : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserMetaJsonSdkInfoCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *app_version __attribute__((swift_name("app_version")));
@property (readonly) NSString *sdk_id __attribute__((swift_name("sdk_id")));
@property (readonly) NSString *sdk_version __attribute__((swift_name("sdk_version")));
- (instancetype)initWithSdk_id:(NSString *)sdk_id sdk_version:(NSString *)sdk_version app_version:(NSString *)app_version __attribute__((swift_name("init(sdk_id:sdk_version:app_version:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserMetaJsonSdkInfo *)doCopySdk_id:(NSString *)sdk_id sdk_version:(NSString *)sdk_version app_version:(NSString *)app_version __attribute__((swift_name("doCopy(sdk_id:sdk_version:app_version:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MetaJson.SdkInfoCompanion")))
@interface Zkbrain_parserMetaJsonSdkInfoCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserMetaJsonSdkInfoCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 离线/弱网未决云端基线记录（持久化加密存储，支持 App 冷重启后自动补传）
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("PendingCloudBaseline")))
@interface Zkbrain_parserPendingCloudBaseline : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserPendingCloudBaselineCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *baselineId __attribute__((swift_name("baselineId")));
@property (readonly) Zkbrain_parserBaselineBundle *bundle __attribute__((swift_name("bundle")));
@property (readonly) int64_t createdAt __attribute__((swift_name("createdAt")));
@property (readonly) NSString *deviceModel __attribute__((swift_name("deviceModel")));
@property (readonly) NSString *fileName __attribute__((swift_name("fileName")));
@property (readonly) NSString * _Nullable lastError __attribute__((swift_name("lastError")));
@property (readonly) int32_t minUploadBytes __attribute__((swift_name("minUploadBytes")));
@property (readonly) int32_t retryCount __attribute__((swift_name("retryCount")));
@property (readonly) NSString *sdkVersion __attribute__((swift_name("sdkVersion")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithBaselineId:(NSString *)baselineId userId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion fileName:(NSString *)fileName minUploadBytes:(int32_t)minUploadBytes createdAt:(int64_t)createdAt retryCount:(int32_t)retryCount lastError:(NSString * _Nullable)lastError bundle:(Zkbrain_parserBaselineBundle *)bundle __attribute__((swift_name("init(baselineId:userId:deviceModel:sdkVersion:fileName:minUploadBytes:createdAt:retryCount:lastError:bundle:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserPendingCloudBaseline *)doCopyBaselineId:(NSString *)baselineId userId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion fileName:(NSString *)fileName minUploadBytes:(int32_t)minUploadBytes createdAt:(int64_t)createdAt retryCount:(int32_t)retryCount lastError:(NSString * _Nullable)lastError bundle:(Zkbrain_parserBaselineBundle *)bundle __attribute__((swift_name("doCopy(baselineId:userId:deviceModel:sdkVersion:fileName:minUploadBytes:createdAt:retryCount:lastError:bundle:)")));

/**
 * 离线/弱网未决云端基线记录（持久化加密存储，支持 App 冷重启后自动补传）
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 离线/弱网未决云端基线记录（持久化加密存储，支持 App 冷重启后自动补传）
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 离线/弱网未决云端基线记录（持久化加密存储，支持 App 冷重启后自动补传）
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 离线/弱网未决云端基线记录（持久化加密存储，支持 App 冷重启后自动补传）
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("PendingCloudBaseline.Companion")))
@interface Zkbrain_parserPendingCloudBaselineCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserPendingCloudBaselineCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 离线/弱网未决云端基线记录（持久化加密存储，支持 App 冷重启后自动补传）
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 离线/弱网未决云端基线记录（持久化加密存储，支持 App 冷重启后自动补传）
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 离线未决上传会话记录
 * 用于网络断开/请求异常时暂存本地密文文件与会话元数据，支持网络恢复后静默或主动重传
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("PendingCloudSession")))
@interface Zkbrain_parserPendingCloudSession : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserPendingCloudSessionCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) int64_t createdAt __attribute__((swift_name("createdAt")));
@property (readonly) NSString *encryptedFilePath __attribute__((swift_name("encryptedFilePath")));
@property (readonly) NSString * _Nullable fileSignature __attribute__((swift_name("fileSignature")));
@property (readonly) int32_t fileSizeBytes __attribute__((swift_name("fileSizeBytes")));
@property (readonly) NSString * _Nullable lastError __attribute__((swift_name("lastError")));
@property (readonly) BOOL needSessionInit __attribute__((swift_name("needSessionInit")));
@property (readonly) Zkbrain_parserPresignedInfoData *presignedInfo __attribute__((swift_name("presignedInfo")));
@property (readonly) int32_t retryCount __attribute__((swift_name("retryCount")));
@property (readonly) int32_t sampleRate __attribute__((swift_name("sampleRate")));
@property (readonly) NSString *scene __attribute__((swift_name("scene")));
@property (readonly) NSString * _Nullable sdkSecret __attribute__((swift_name("sdkSecret")));
@property (readonly) NSString *sessionId __attribute__((swift_name("sessionId")));
@property (readonly) NSString *sn __attribute__((swift_name("sn")));
@property (readonly) NSString *taskType __attribute__((swift_name("taskType")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithSessionId:(NSString *)sessionId userId:(NSString *)userId sn:(NSString *)sn scene:(NSString *)scene taskType:(NSString *)taskType sampleRate:(int32_t)sampleRate encryptedFilePath:(NSString *)encryptedFilePath fileSizeBytes:(int32_t)fileSizeBytes createdAt:(int64_t)createdAt presignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo sdkSecret:(NSString * _Nullable)sdkSecret retryCount:(int32_t)retryCount lastError:(NSString * _Nullable)lastError needSessionInit:(BOOL)needSessionInit fileSignature:(NSString * _Nullable)fileSignature __attribute__((swift_name("init(sessionId:userId:sn:scene:taskType:sampleRate:encryptedFilePath:fileSizeBytes:createdAt:presignedInfo:sdkSecret:retryCount:lastError:needSessionInit:fileSignature:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserPendingCloudSession *)doCopySessionId:(NSString *)sessionId userId:(NSString *)userId sn:(NSString *)sn scene:(NSString *)scene taskType:(NSString *)taskType sampleRate:(int32_t)sampleRate encryptedFilePath:(NSString *)encryptedFilePath fileSizeBytes:(int32_t)fileSizeBytes createdAt:(int64_t)createdAt presignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo sdkSecret:(NSString * _Nullable)sdkSecret retryCount:(int32_t)retryCount lastError:(NSString * _Nullable)lastError needSessionInit:(BOOL)needSessionInit fileSignature:(NSString * _Nullable)fileSignature __attribute__((swift_name("doCopy(sessionId:userId:sn:scene:taskType:sampleRate:encryptedFilePath:fileSizeBytes:createdAt:presignedInfo:sdkSecret:retryCount:lastError:needSessionInit:fileSignature:)")));

/**
 * 离线未决上传会话记录
 * 用于网络断开/请求异常时暂存本地密文文件与会话元数据，支持网络恢复后静默或主动重传
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 离线未决上传会话记录
 * 用于网络断开/请求异常时暂存本地密文文件与会话元数据，支持网络恢复后静默或主动重传
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 离线未决上传会话记录
 * 用于网络断开/请求异常时暂存本地密文文件与会话元数据，支持网络恢复后静默或主动重传
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 离线未决上传会话记录
 * 用于网络断开/请求异常时暂存本地密文文件与会话元数据，支持网络恢复后静默或主动重传
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("PendingCloudSession.Companion")))
@interface Zkbrain_parserPendingCloudSessionCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserPendingCloudSessionCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 离线未决上传会话记录
 * 用于网络断开/请求异常时暂存本地密文文件与会话元数据，支持网络恢复后静默或主动重传
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 离线未决上传会话记录
 * 用于网络断开/请求异常时暂存本地密文文件与会话元数据，支持网络恢复后静默或主动重传
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordContextParams")))
@interface Zkbrain_parserRecordContextParams : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserRecordContextParamsCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) Zkbrain_parserBaselineBundle * _Nullable baselineData __attribute__((swift_name("baselineData")));
@property (readonly) NSString * _Nullable baselineFileName __attribute__((swift_name("baselineFileName")));
@property (readonly) NSString * _Nullable baselineId __attribute__((swift_name("baselineId")));
@property (readonly) NSString * _Nullable deviceSn __attribute__((swift_name("deviceSn")));
@property (readonly) NSString *nonce __attribute__((swift_name("nonce")));
@property (readonly) NSString *scene __attribute__((swift_name("scene")));
@property (readonly) NSString *sessionExpiresAt __attribute__((swift_name("sessionExpiresAt")));
@property (readonly) NSString *sessionId __attribute__((swift_name("sessionId")));
@property (readonly) NSString *taskId __attribute__((swift_name("taskId")));
@property (readonly) NSString *taskType __attribute__((swift_name("taskType")));
@property (readonly) NSString *userId __attribute__((swift_name("userId")));
- (instancetype)initWithSessionId:(NSString *)sessionId nonce:(NSString *)nonce taskId:(NSString *)taskId userId:(NSString *)userId scene:(NSString *)scene taskType:(NSString *)taskType sessionExpiresAt:(NSString *)sessionExpiresAt deviceSn:(NSString * _Nullable)deviceSn baselineData:(Zkbrain_parserBaselineBundle * _Nullable)baselineData baselineId:(NSString * _Nullable)baselineId baselineFileName:(NSString * _Nullable)baselineFileName __attribute__((swift_name("init(sessionId:nonce:taskId:userId:scene:taskType:sessionExpiresAt:deviceSn:baselineData:baselineId:baselineFileName:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserRecordContextParams *)doCopySessionId:(NSString *)sessionId nonce:(NSString *)nonce taskId:(NSString *)taskId userId:(NSString *)userId scene:(NSString *)scene taskType:(NSString *)taskType sessionExpiresAt:(NSString *)sessionExpiresAt deviceSn:(NSString * _Nullable)deviceSn baselineData:(Zkbrain_parserBaselineBundle * _Nullable)baselineData baselineId:(NSString * _Nullable)baselineId baselineFileName:(NSString * _Nullable)baselineFileName __attribute__((swift_name("doCopy(sessionId:nonce:taskId:userId:scene:taskType:sessionExpiresAt:deviceSn:baselineData:baselineId:baselineFileName:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordContextParams.Companion")))
@interface Zkbrain_parserRecordContextParamsCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserRecordContextParamsCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 脑机数据采集质量与有效时长配置
 *
 * 核心安全底线（Guardrail）：
 * - 基线有效时长最低不可低于 30 秒 ([MIN_ALLOWED_BASELINE_SECONDS])
 * - 任务有效时长最低不可低于 60 秒 / 1分钟 ([MIN_ALLOWED_TASK_SECONDS])
 * - 以脑机信号质量 signal <= 100 ([isEffectiveSignal], signal in 0..100) 计算有效时长
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordQualityConfig")))
@interface Zkbrain_parserRecordQualityConfig : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserRecordQualityConfigCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) BOOL enforceValidation __attribute__((swift_name("enforceValidation")));
@property (readonly) int32_t minBaselineEffectiveSeconds __attribute__((swift_name("minBaselineEffectiveSeconds")));
@property (readonly) int32_t minTaskEffectiveSeconds __attribute__((swift_name("minTaskEffectiveSeconds")));
@property (readonly) int32_t minTotalEffectiveSeconds __attribute__((swift_name("minTotalEffectiveSeconds")));
@property (readonly) BOOL requireBaseline __attribute__((swift_name("requireBaseline")));
- (instancetype)initWithMinBaselineEffectiveSeconds:(int32_t)minBaselineEffectiveSeconds minTaskEffectiveSeconds:(int32_t)minTaskEffectiveSeconds minTotalEffectiveSeconds:(int32_t)minTotalEffectiveSeconds enforceValidation:(BOOL)enforceValidation requireBaseline:(BOOL)requireBaseline __attribute__((swift_name("init(minBaselineEffectiveSeconds:minTaskEffectiveSeconds:minTotalEffectiveSeconds:enforceValidation:requireBaseline:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserRecordQualityConfig *)doCopyMinBaselineEffectiveSeconds:(int32_t)minBaselineEffectiveSeconds minTaskEffectiveSeconds:(int32_t)minTaskEffectiveSeconds minTotalEffectiveSeconds:(int32_t)minTotalEffectiveSeconds enforceValidation:(BOOL)enforceValidation requireBaseline:(BOOL)requireBaseline __attribute__((swift_name("doCopy(minBaselineEffectiveSeconds:minTaskEffectiveSeconds:minTotalEffectiveSeconds:enforceValidation:requireBaseline:)")));

/**
 * 脑机数据采集质量与有效时长配置
 *
 * 核心安全底线（Guardrail）：
 * - 基线有效时长最低不可低于 30 秒 ([MIN_ALLOWED_BASELINE_SECONDS])
 * - 任务有效时长最低不可低于 60 秒 / 1分钟 ([MIN_ALLOWED_TASK_SECONDS])
 * - 以脑机信号质量 signal <= 100 ([isEffectiveSignal], signal in 0..100) 计算有效时长
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 脑机数据采集质量与有效时长配置
 *
 * 核心安全底线（Guardrail）：
 * - 基线有效时长最低不可低于 30 秒 ([MIN_ALLOWED_BASELINE_SECONDS])
 * - 任务有效时长最低不可低于 60 秒 / 1分钟 ([MIN_ALLOWED_TASK_SECONDS])
 * - 以脑机信号质量 signal <= 100 ([isEffectiveSignal], signal in 0..100) 计算有效时长
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 脑机数据采集质量与有效时长配置
 *
 * 核心安全底线（Guardrail）：
 * - 基线有效时长最低不可低于 30 秒 ([MIN_ALLOWED_BASELINE_SECONDS])
 * - 任务有效时长最低不可低于 60 秒 / 1分钟 ([MIN_ALLOWED_TASK_SECONDS])
 * - 以脑机信号质量 signal <= 100 ([isEffectiveSignal], signal in 0..100) 计算有效时长
 */
- (NSString *)description __attribute__((swift_name("description()")));

/**
 * 是否在封包时强制执行有效性与时长校验
 * 默认 true
 */

/**
 * 基线阶段最小有效时长（秒，要求 signal <= 100）
 * 必须 >= 30 秒
 */

/**
 * 任务阶段最小有效时长（秒，要求 signal <= 100）
 * 必须 >= 60 秒 (1 分钟)
 */

/**
 * 会话总最小有效时长（秒，要求 signal <= 100）
 * 建议 >= 90 秒以满足云端算法引擎最小输入要求
 */

/**
 * 是否强制要求会话包含基线采集阶段
 * 若为 true，且会话中未检测到基线采集（基线有效时长为 0），则判定校验不通过
 */
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordQualityConfig.Companion")))
@interface Zkbrain_parserRecordQualityConfigCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserRecordQualityConfigCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) int32_t DEFAULT_MIN_BASELINE_SECONDS __attribute__((swift_name("DEFAULT_MIN_BASELINE_SECONDS")));
@property (readonly) int32_t DEFAULT_MIN_TASK_SECONDS __attribute__((swift_name("DEFAULT_MIN_TASK_SECONDS")));
@property (readonly) int32_t DEFAULT_MIN_TOTAL_SECONDS __attribute__((swift_name("DEFAULT_MIN_TOTAL_SECONDS")));
@property (readonly) int32_t EFFECTIVE_SIGNAL_MAX_INCLUSIVE __attribute__((swift_name("EFFECTIVE_SIGNAL_MAX_INCLUSIVE")));
@property (readonly) int32_t MIN_ALLOWED_BASELINE_SECONDS __attribute__((swift_name("MIN_ALLOWED_BASELINE_SECONDS")));
@property (readonly) int32_t MIN_ALLOWED_TASK_SECONDS __attribute__((swift_name("MIN_ALLOWED_TASK_SECONDS")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/** 判断信号质量是否在 100 及以内 (0..100 为有效数据，>100 为接触不良/脱落) */
- (BOOL)isEffectiveSignalSignal:(int32_t)signal __attribute__((swift_name("isEffectiveSignal(signal:)")));

/**
 * 创建安全受防护的配置项：若传入值低于底线门槛，自动安全向上收敛至最低安全值
 */
- (Zkbrain_parserRecordQualityConfig *)safeMinBaselineSeconds:(int32_t)minBaselineSeconds minTaskSeconds:(int32_t)minTaskSeconds minTotalSeconds:(int32_t)minTotalSeconds enforceValidation:(BOOL)enforceValidation requireBaseline:(BOOL)requireBaseline __attribute__((swift_name("safe(minBaselineSeconds:minTaskSeconds:minTotalSeconds:enforceValidation:requireBaseline:)")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));

/** 有效脑电信号质量上限（含，即 signal in 0..100 视为有效） */
@end


/**
 * 脑电有效数据质量强校验异常
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordQualityException")))
@interface Zkbrain_parserRecordQualityException : Zkbrain_parserBrainscapeApiException
@property (readonly) Zkbrain_parserRecordQualityValidationResult *validationResult __attribute__((swift_name("validationResult")));
- (instancetype)initWithValidationResult:(Zkbrain_parserRecordQualityValidationResult *)validationResult __attribute__((swift_name("init(validationResult:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithCode:(NSString *)code rawMessage:(NSString *)rawMessage httpStatus:(Zkbrain_parserInt * _Nullable)httpStatus friendlyMessage:(NSString *)friendlyMessage __attribute__((swift_name("init(code:rawMessage:httpStatus:friendlyMessage:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
@end


/**
 * 脑机数据采集质量与有效时长实时追踪与校验器
 *
 * 核心设计准则：
 * 1. 以 [MultiBrainEeg.signal] <= 100 (0..100) 判定数据是否有效（200 为脱落，>100 为接触不良）；
 * 2. 统计并区分【基线采集阶段】与【任务采集阶段】的有效时长与物理总时长；
 * 3. 封包前强制执行安全底线校验：
 *    - 基线有效时长不得低于设定阈值，且硬性底线不得低于 30 秒；
 *    - 任务有效时长不得低于设定阈值，且硬性底线不得低于 60 秒 (1分钟)；
 * 4. 实时暴露信号质量状态流与有效秒数，支持 UI 倒计时与佩戴状态监控。
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordQualityTracker")))
@interface Zkbrain_parserRecordQualityTracker : Zkbrain_parserBase
@property Zkbrain_parserRecordQualityConfig *config __attribute__((swift_name("config")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> currentSignal __attribute__((swift_name("currentSignal")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> realtimeEffectiveSeconds __attribute__((swift_name("realtimeEffectiveSeconds")));
- (instancetype)initWithConfig:(Zkbrain_parserRecordQualityConfig *)config __attribute__((swift_name("init(config:)"))) __attribute__((objc_designated_initializer));

/** 获取样本中记录的最大时间戳 (毫秒)，用于仿真灌包与非实时环境下的时间跨度判定 (O(1) 性能且绝对并发安全) */
- (int64_t)getMaxSampleTimelineMs __attribute__((swift_name("getMaxSampleTimelineMs()")));

/** 获取记录的样本总数 (O(1)) */
- (int32_t)getSamplesCount __attribute__((swift_name("getSamplesCount()")));

/**
 * 安全获取样本快照，返回纯粹不可变集合，绝对并发安全
 */
- (NSArray<Zkbrain_parserEegQualitySample *> *)getSamplesSnapshot __attribute__((swift_name("getSamplesSnapshot()")));

/** 是否已记录样本 (O(1)) */
- (BOOL)hasSamples __attribute__((swift_name("hasSamples()")));

/**
 * 🌟 链路守护自愈：脑电设备断开连接时触发，立即将当前信号置为脱落 (200)，防止信号卡死在良好状态
 */
- (void)onDeviceDisconnectedTimelineMs:(int64_t)timelineMs __attribute__((swift_name("onDeviceDisconnected(timelineMs:)")));

/**
 * 记录 1Hz 频段数据到达时的质量状态
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)recordSampleTimelineMs:(int64_t)timelineMs signal:(int32_t)signal completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("recordSample(timelineMs:signal:completionHandler:)")));

/**
 * 快速非挂起记录采样 (供流式采集快速追加，通过不可变快照保障绝对并发安全)
 */
- (void)recordSampleSyncTimelineMs:(int64_t)timelineMs signal:(int32_t)signal __attribute__((swift_name("recordSampleSync(timelineMs:signal:)")));

/**
 * 重置追踪器所有统计状态
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)resetWithCompletionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("reset(completionHandler:)")));

/**
 * 同步非挂起安全重置 (供初始化或主线程安全调用)
 */
- (void)resetSync __attribute__((swift_name("resetSync()")));

/**
 * 根据录制全过程的事件标记 ([events]) 与可选的外部复用基线时长计算阶段并执行质量校验
 */
- (Zkbrain_parserRecordQualityValidationResult *)validateEvents:(NSArray<Zkbrain_parserEventRecord *> *)events totalDurationSeconds:(int64_t)totalDurationSeconds currentScene:(NSString *)currentScene currentTaskType:(NSString *)currentTaskType overrideConfig:(Zkbrain_parserRecordQualityConfig * _Nullable)overrideConfig attachedBaselineEffectiveSeconds:(int32_t)attachedBaselineEffectiveSeconds attachedBaselineTotalSeconds:(int32_t)attachedBaselineTotalSeconds hasCloudBaseline:(BOOL)hasCloudBaseline __attribute__((swift_name("validate(events:totalDurationSeconds:currentScene:currentTaskType:overrideConfig:attachedBaselineEffectiveSeconds:attachedBaselineTotalSeconds:hasCloudBaseline:)")));
@end


/**
 * 脑机数据有效性校验与阶段时长统计结果
 *
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordQualityValidationResult")))
@interface Zkbrain_parserRecordQualityValidationResult : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserRecordQualityValidationResultCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) int32_t baselineEffectiveSeconds __attribute__((swift_name("baselineEffectiveSeconds")));
@property (readonly) int64_t baselineTotalSeconds __attribute__((swift_name("baselineTotalSeconds")));
@property (readonly) int32_t currentSignal __attribute__((swift_name("currentSignal")));
@property (readonly) int32_t effectiveSamplesCount __attribute__((swift_name("effectiveSamplesCount")));
@property (readonly) NSString * _Nullable errorMessage __attribute__((swift_name("errorMessage")));
@property (readonly) float goodSignalRatio __attribute__((swift_name("goodSignalRatio")));
@property (readonly) BOOL hasBaselinePhase __attribute__((swift_name("hasBaselinePhase")));
@property (readonly) BOOL hasTaskPhase __attribute__((swift_name("hasTaskPhase")));
@property (readonly) BOOL isValid __attribute__((swift_name("isValid")));
@property (readonly) int32_t taskEffectiveSeconds __attribute__((swift_name("taskEffectiveSeconds")));
@property (readonly) int64_t taskTotalSeconds __attribute__((swift_name("taskTotalSeconds")));
@property (readonly) int32_t totalEffectiveSeconds __attribute__((swift_name("totalEffectiveSeconds")));
@property (readonly) int64_t totalPhysicalDurationSeconds __attribute__((swift_name("totalPhysicalDurationSeconds")));
@property (readonly) int32_t totalSamplesCount __attribute__((swift_name("totalSamplesCount")));
- (instancetype)initWithIsValid:(BOOL)isValid totalPhysicalDurationSeconds:(int64_t)totalPhysicalDurationSeconds totalEffectiveSeconds:(int32_t)totalEffectiveSeconds baselineEffectiveSeconds:(int32_t)baselineEffectiveSeconds taskEffectiveSeconds:(int32_t)taskEffectiveSeconds baselineTotalSeconds:(int64_t)baselineTotalSeconds taskTotalSeconds:(int64_t)taskTotalSeconds goodSignalRatio:(float)goodSignalRatio totalSamplesCount:(int32_t)totalSamplesCount effectiveSamplesCount:(int32_t)effectiveSamplesCount currentSignal:(int32_t)currentSignal hasBaselinePhase:(BOOL)hasBaselinePhase hasTaskPhase:(BOOL)hasTaskPhase errorMessage:(NSString * _Nullable)errorMessage __attribute__((swift_name("init(isValid:totalPhysicalDurationSeconds:totalEffectiveSeconds:baselineEffectiveSeconds:taskEffectiveSeconds:baselineTotalSeconds:taskTotalSeconds:goodSignalRatio:totalSamplesCount:effectiveSamplesCount:currentSignal:hasBaselinePhase:hasTaskPhase:errorMessage:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserRecordQualityValidationResult *)doCopyIsValid:(BOOL)isValid totalPhysicalDurationSeconds:(int64_t)totalPhysicalDurationSeconds totalEffectiveSeconds:(int32_t)totalEffectiveSeconds baselineEffectiveSeconds:(int32_t)baselineEffectiveSeconds taskEffectiveSeconds:(int32_t)taskEffectiveSeconds baselineTotalSeconds:(int64_t)baselineTotalSeconds taskTotalSeconds:(int64_t)taskTotalSeconds goodSignalRatio:(float)goodSignalRatio totalSamplesCount:(int32_t)totalSamplesCount effectiveSamplesCount:(int32_t)effectiveSamplesCount currentSignal:(int32_t)currentSignal hasBaselinePhase:(BOOL)hasBaselinePhase hasTaskPhase:(BOOL)hasTaskPhase errorMessage:(NSString * _Nullable)errorMessage __attribute__((swift_name("doCopy(isValid:totalPhysicalDurationSeconds:totalEffectiveSeconds:baselineEffectiveSeconds:taskEffectiveSeconds:baselineTotalSeconds:taskTotalSeconds:goodSignalRatio:totalSamplesCount:effectiveSamplesCount:currentSignal:hasBaselinePhase:hasTaskPhase:errorMessage:)")));

/**
 * 脑机数据有效性校验与阶段时长统计结果
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 脑机数据有效性校验与阶段时长统计结果
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 脑机数据有效性校验与阶段时长统计结果
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 脑机数据有效性校验与阶段时长统计结果
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordQualityValidationResult.Companion")))
@interface Zkbrain_parserRecordQualityValidationResultCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserRecordQualityValidationResultCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 脑机数据有效性校验与阶段时长统计结果
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 脑机数据有效性校验与阶段时长统计结果
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordResult")))
@interface Zkbrain_parserRecordResult : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserRecordResultCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) Zkbrain_parserBaselineBundle * _Nullable baselineBundle __attribute__((swift_name("baselineBundle")));
@property (readonly) int64_t baselineDurationSeconds __attribute__((swift_name("baselineDurationSeconds")));
@property (readonly) int64_t durationSeconds __attribute__((swift_name("durationSeconds")));
@property (readonly) NSString * _Nullable encryptedAesKeyBase64 __attribute__((swift_name("encryptedAesKeyBase64")));
@property (readonly) BOOL hasBaseline __attribute__((swift_name("hasBaseline")));
@property (readonly) BOOL isBaselineReused __attribute__((swift_name("isBaselineReused")));
@property (readonly) BOOL isEncrypted __attribute__((swift_name("isEncrypted")));
@property (readonly) NSString * _Nullable ivBase64 __attribute__((swift_name("ivBase64")));
@property (readonly) NSString *packageDigest __attribute__((swift_name("packageDigest")));
@property (readonly) NSString *sessionId __attribute__((swift_name("sessionId")));
@property (readonly) Zkbrain_parserRecordSignatureJson * _Nullable signature __attribute__((swift_name("signature")));
@property (readonly) Zkbrain_parserLong * _Nullable sizeBytes __attribute__((swift_name("sizeBytes")));
@property (readonly) NSString *zipPath __attribute__((swift_name("zipPath")));
- (instancetype)initWithZipPath:(NSString *)zipPath sessionId:(NSString *)sessionId packageDigest:(NSString *)packageDigest signature:(Zkbrain_parserRecordSignatureJson * _Nullable)signature durationSeconds:(int64_t)durationSeconds sizeBytes:(Zkbrain_parserLong * _Nullable)sizeBytes isEncrypted:(BOOL)isEncrypted encryptedAesKeyBase64:(NSString * _Nullable)encryptedAesKeyBase64 ivBase64:(NSString * _Nullable)ivBase64 hasBaseline:(BOOL)hasBaseline isBaselineReused:(BOOL)isBaselineReused baselineDurationSeconds:(int64_t)baselineDurationSeconds baselineBundle:(Zkbrain_parserBaselineBundle * _Nullable)baselineBundle __attribute__((swift_name("init(zipPath:sessionId:packageDigest:signature:durationSeconds:sizeBytes:isEncrypted:encryptedAesKeyBase64:ivBase64:hasBaseline:isBaselineReused:baselineDurationSeconds:baselineBundle:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserRecordResult *)doCopyZipPath:(NSString *)zipPath sessionId:(NSString *)sessionId packageDigest:(NSString *)packageDigest signature:(Zkbrain_parserRecordSignatureJson * _Nullable)signature durationSeconds:(int64_t)durationSeconds sizeBytes:(Zkbrain_parserLong * _Nullable)sizeBytes isEncrypted:(BOOL)isEncrypted encryptedAesKeyBase64:(NSString * _Nullable)encryptedAesKeyBase64 ivBase64:(NSString * _Nullable)ivBase64 hasBaseline:(BOOL)hasBaseline isBaselineReused:(BOOL)isBaselineReused baselineDurationSeconds:(int64_t)baselineDurationSeconds baselineBundle:(Zkbrain_parserBaselineBundle * _Nullable)baselineBundle __attribute__((swift_name("doCopy(zipPath:sessionId:packageDigest:signature:durationSeconds:sizeBytes:isEncrypted:encryptedAesKeyBase64:ivBase64:hasBaseline:isBaselineReused:baselineDurationSeconds:baselineBundle:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));

/** 若为基线录制会话，输出本次采集到的完整基线三表结构包，供宿主保存或塞入后续任务 */

/** 本次数据包内有效基线数据时长 (秒) */

/** 采集持续总时长 (秒) */

/** 经服务端 RSA-2048 公钥加密的 32 字节 AES 密钥 (Base64 编码，供离线数字信封上传) */

/** 本次数据包内是否包含或沿用了基线 */

/** 本次数据包是否复用了历史外部基线 */

/** 是否已启用高强度加密 */

/** 动态 16 字节 AES 初始向量 IV (Base64 编码) */

/** 核心数据包防篡改 SHA-256 摘要 (标准 4 核心文件字母序拼接) */

/** 录制会话 ID */

/** 签名防伪结果 */

/** 压缩包大小 (字节数) */

/** 最终生成的 ZIP 压缩包物理路径 (若启用加密则指向密文包) */
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordResult.Companion")))
@interface Zkbrain_parserRecordResultCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserRecordResultCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * @note annotations
 *   kotlinx.serialization.Serializable
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordSignatureJson")))
@interface Zkbrain_parserRecordSignatureJson : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserRecordSignatureJsonCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSDictionary<NSString *, NSString *> *content_hash __attribute__((swift_name("content_hash")));
@property (readonly) NSString *nonce __attribute__((swift_name("nonce")));
@property (readonly) NSString *package_digest __attribute__((swift_name("package_digest")));
@property (readonly) NSString *sdk_id __attribute__((swift_name("sdk_id")));
@property (readonly) NSString *sdk_signature __attribute__((swift_name("sdk_signature")));
@property (readonly) NSString *session_id __attribute__((swift_name("session_id")));
@property (readonly) NSString *signature_algorithm __attribute__((swift_name("signature_algorithm")));
@property (readonly) NSString *signature_version __attribute__((swift_name("signature_version")));
@property (readonly) NSString *signed_by __attribute__((swift_name("signed_by")));
@property (readonly) NSString *sn __attribute__((swift_name("sn")));
- (instancetype)initWithSignature_version:(NSString *)signature_version session_id:(NSString *)session_id nonce:(NSString *)nonce sn:(NSString *)sn content_hash:(NSDictionary<NSString *, NSString *> *)content_hash package_digest:(NSString *)package_digest signed_by:(NSString *)signed_by sdk_id:(NSString *)sdk_id signature_algorithm:(NSString *)signature_algorithm sdk_signature:(NSString *)sdk_signature __attribute__((swift_name("init(signature_version:session_id:nonce:sn:content_hash:package_digest:signed_by:sdk_id:signature_algorithm:sdk_signature:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserRecordSignatureJson *)doCopySignature_version:(NSString *)signature_version session_id:(NSString *)session_id nonce:(NSString *)nonce sn:(NSString *)sn content_hash:(NSDictionary<NSString *, NSString *> *)content_hash package_digest:(NSString *)package_digest signed_by:(NSString *)signed_by sdk_id:(NSString *)sdk_id signature_algorithm:(NSString *)signature_algorithm sdk_signature:(NSString *)sdk_signature __attribute__((swift_name("doCopy(signature_version:session_id:nonce:sn:content_hash:package_digest:signed_by:sdk_id:signature_algorithm:sdk_signature:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordSignatureJson.Companion")))
@interface Zkbrain_parserRecordSignatureJsonCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserRecordSignatureJsonCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * 脑机数据三表 (eeg_raw, eeg_bands, events) 智能基线缝合与特征抽取引擎
 *
 * 核心设计准则：
 * 1. 严格确保数据真实性：严禁使用任何算法或数学公式伪造脑电波形或频段数据；
 * 2. 严格时钟单调性保障：基线原始采样时间戳平滑映射在 [0, baselineDurationMs - 1] 区间，
 *    任务采样点严格向后平移 +baselineDurationMs，sample_index 严格自增无断点；
 * 3. 内存与流式性能优化 (Chunked / Low-memory Footprint)：
 *    避免全量将超大原始波形文件 (512Hz 下长录制) 整体一次性加载为大字符串拼装，防止移动端 OOM；
 * 4. 0ms 全包容器封闭规范：
 *    recording_start (code 1) 锚定在 0ms，中间事件平移，recording_end (code 9) 封闭全包。
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("RecordStitchEngine")))
@interface Zkbrain_parserRecordStitchEngine : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserRecordStitchEngine *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 脑机数据三表 (eeg_raw, eeg_bands, events) 智能基线缝合与特征抽取引擎
 *
 * 核心设计准则：
 * 1. 严格确保数据真实性：严禁使用任何算法或数学公式伪造脑电波形或频段数据；
 * 2. 严格时钟单调性保障：基线原始采样时间戳平滑映射在 [0, baselineDurationMs - 1] 区间，
 *    任务采样点严格向后平移 +baselineDurationMs，sample_index 严格自增无断点；
 * 3. 内存与流式性能优化 (Chunked / Low-memory Footprint)：
 *    避免全量将超大原始波形文件 (512Hz 下长录制) 整体一次性加载为大字符串拼装，防止移动端 OOM；
 * 4. 0ms 全包容器封闭规范：
 *    recording_start (code 1) 锚定在 0ms，中间事件平移，recording_end (code 9) 封闭全包。
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)recordStitchEngine __attribute__((swift_name("init()")));

/**
 * 从现场录制沙盒提取高保真可复用的 BaselineBundle
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)extractBaselineBundleSessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder sessionId:(NSString *)sessionId userId:(NSString *)userId sn:(NSString *)sn sampleRate:(int32_t)sampleRate taskDurationSecs:(int64_t)taskDurationSecs validation:(Zkbrain_parserRecordQualityValidationResult *)validation eventsSnapshot:(NSArray<Zkbrain_parserEventRecord *> *)eventsSnapshot completionHandler:(void (^)(Zkbrain_parserBaselineBundle * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("extractBaselineBundle(sessionFolder:sessionId:userId:sn:sampleRate:taskDurationSecs:validation:eventsSnapshot:completionHandler:)")));

/**
 * 将挂载的历史基线包物理前置缝合进任务三表并平移时间轴
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)prependAttachedBaselineToSessionSessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder sampleRate:(int32_t)sampleRate taskDurationSecs:(int64_t)taskDurationSecs validation:(Zkbrain_parserRecordQualityValidationResult *)validation eventsSnapshot:(NSArray<Zkbrain_parserEventRecord *> *)eventsSnapshot bundle:(Zkbrain_parserBaselineBundle *)bundle completionHandler:(void (^)(Zkbrain_parserBaselineStitchOutcome * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("prependAttachedBaselineToSession(sessionFolder:sampleRate:taskDurationSecs:validation:eventsSnapshot:bundle:completionHandler:)")));

/**
 * 将现场基线或外部挂载基线智能缝合/抽取至会话沙盒三表
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)stitchBaselineToThreeTablesSessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder sessionId:(NSString *)sessionId userId:(NSString *)userId sn:(NSString *)sn sampleRate:(int32_t)sampleRate currentScene:(NSString *)currentScene currentTaskType:(NSString *)currentTaskType taskDurationSecs:(int64_t)taskDurationSecs validation:(Zkbrain_parserRecordQualityValidationResult *)validation eventsSnapshot:(NSArray<Zkbrain_parserEventRecord *> *)eventsSnapshot reusedBaseline:(Zkbrain_parserBaselineBundle * _Nullable)reusedBaseline completionHandler:(void (^)(Zkbrain_parserBaselineStitchOutcome * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("stitchBaselineToThreeTables(sessionFolder:sessionId:userId:sn:sampleRate:currentScene:currentTaskType:taskDurationSecs:validation:eventsSnapshot:reusedBaseline:completionHandler:)")));

/**
 * 写出标准未拼接的 events.csv
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeStandardEventsCsvEventsFile:(Zkbrain_parserKorlibs_io_vfsVfsFile *)eventsFile events:(NSArray<Zkbrain_parserEventRecord *> *)events completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("writeStandardEventsCsv(eventsFile:events:completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ReportOptions")))
@interface Zkbrain_parserReportOptions : Zkbrain_parserBase
@property (readonly) NSString *itemName __attribute__((swift_name("itemName")));
@property (readonly) NSString *scaleName __attribute__((swift_name("scaleName")));
@property (readonly) id score __attribute__((swift_name("score")));
@property (readonly) id scoreMax __attribute__((swift_name("scoreMax")));
@property (readonly) id scoreMin __attribute__((swift_name("scoreMin")));
- (instancetype)initWithScaleName:(NSString *)scaleName itemName:(NSString *)itemName score:(id)score scoreMin:(id)scoreMin scoreMax:(id)scoreMax __attribute__((swift_name("init(scaleName:itemName:score:scoreMin:scoreMax:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserReportOptions *)doCopyScaleName:(NSString *)scaleName itemName:(NSString *)itemName score:(id)score scoreMin:(id)scoreMin scoreMax:(id)scoreMax __attribute__((swift_name("doCopy(scaleName:itemName:score:scoreMin:scoreMax:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("TaskOptions")))
@interface Zkbrain_parserTaskOptions : Zkbrain_parserBase
@property (readonly) int32_t taskCode __attribute__((swift_name("taskCode")));
@property (readonly) NSString *taskName __attribute__((swift_name("taskName")));
- (instancetype)initWithTaskName:(NSString *)taskName taskCode:(int32_t)taskCode __attribute__((swift_name("init(taskName:taskCode:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserTaskOptions *)doCopyTaskName:(NSString *)taskName taskCode:(int32_t)taskCode __attribute__((swift_name("doCopy(taskName:taskCode:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 🌟 智能三表基线缝合对齐引擎 (ZKBrainBaselineStitcher)
 * 严格对齐微信小程序 ZKBrainRecordManager.ts 与 Python 服务端解包契约：
 * 确保 eeg_raw.csv、eeg_bands.csv、events.csv 在基线区间内 100% 数据严密对应，杜绝时序回流与插值漂移
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainBaselineStitcher")))
@interface Zkbrain_parserZKBrainBaselineStitcher : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainBaselineStitcher *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 🌟 智能三表基线缝合对齐引擎 (ZKBrainBaselineStitcher)
 * 严格对齐微信小程序 ZKBrainRecordManager.ts 与 Python 服务端解包契约：
 * 确保 eeg_raw.csv、eeg_bands.csv、events.csv 在基线区间内 100% 数据严密对应，杜绝时序回流与插值漂移
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBrainBaselineStitcher __attribute__((swift_name("init()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)stitchSessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder events:(NSArray<Zkbrain_parserEventRecord *> *)events baselinePayload:(Zkbrain_parserBaselineBundle * _Nullable)baselinePayload baselineId:(NSString * _Nullable)baselineId sessionDurationMs:(int64_t)sessionDurationMs isBaselineSession:(BOOL)isBaselineSession currentSampleRate:(int32_t)currentSampleRate userId:(NSString * _Nullable)userId deviceSn:(NSString * _Nullable)deviceSn completionHandler:(void (^)(Zkbrain_parserLocalBaselineStitchResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("stitch(sessionFolder:events:baselinePayload:baselineId:sessionDurationMs:isBaselineSession:currentSampleRate:userId:deviceSn:completionHandler:)")));
@end


/**
 * ZKBrain KMP 跨平台【云端一体化】脑机数据录制与分析管理器 (Facade)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainCloudRecordManager")))
@interface Zkbrain_parserZKBrainCloudRecordManager : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserZKBrainCloudRecordManagerCompanion *companion __attribute__((swift_name("companion")));
@property int32_t currentSampleRate __attribute__((swift_name("currentSampleRate")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> currentSignal __attribute__((swift_name("currentSignal")));
@property NSString *currentSn __attribute__((swift_name("currentSn")));
@property NSString *currentUserId __attribute__((swift_name("currentUserId")));
@property NSString *(^ _Nullable customFileSignatureProvider)(Zkbrain_parserKotlinByteArray *) __attribute__((swift_name("customFileSignatureProvider")));
@property Zkbrain_parserRecordQualityConfig *defaultQualityConfig __attribute__((swift_name("defaultQualityConfig")));
@property (readonly) BOOL isRecording __attribute__((swift_name("isRecording")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> isRecordingFlow __attribute__((swift_name("isRecordingFlow")));
@property (readonly) BOOL isSignalGood __attribute__((swift_name("isSignalGood")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> operationStateFlow __attribute__((swift_name("operationStateFlow")));
@property (readonly) Zkbrain_parserRecordQualityTracker *qualityTracker __attribute__((swift_name("qualityTracker")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> realtimeEffectiveSeconds __attribute__((swift_name("realtimeEffectiveSeconds")));
- (void)addSelfReportReport:(Zkbrain_parserReportOptions *)report __attribute__((swift_name("addSelfReport(report:)")));
- (void)attachBaselineBundle:(Zkbrain_parserBaselineBundle *)bundle __attribute__((swift_name("attachBaseline(bundle:)")));
- (Zkbrain_parserBaselineBundle *)attachBaselineFromJsonBundleJson:(NSString *)bundleJson __attribute__((swift_name("attachBaselineFromJson(bundleJson:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)cancelRecordingWithCompletionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("cancelRecording(completionHandler:)")));
- (void)clearCloudBaselineCacheUserId:(NSString * _Nullable)userId __attribute__((swift_name("clearCloudBaselineCache(userId:)")));
- (NSString *)computeFileSignatureFileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes __attribute__((swift_name("computeFileSignature(fileBytes:)")));
- (void)configClientBaseUrl:(NSString *)baseUrl clientKey:(NSString *)clientKey clientSecret:(NSString *)clientSecret presignedUploadProxyBaseUrl:(NSString * _Nullable)presignedUploadProxyBaseUrl presignedUrlRewriter:(NSString *(^ _Nullable)(NSString *))presignedUrlRewriter __attribute__((swift_name("configClient(baseUrl:clientKey:clientSecret:presignedUploadProxyBaseUrl:presignedUrlRewriter:)")));
- (void)configClientWithIdBaseUrl:(NSString *)baseUrl clientId:(NSString *)clientId clientSecret:(NSString *)clientSecret presignedUploadProxyBaseUrl:(NSString * _Nullable)presignedUploadProxyBaseUrl presignedUrlRewriter:(NSString *(^ _Nullable)(NSString *))presignedUrlRewriter __attribute__((swift_name("configClientWithId(baseUrl:clientId:clientSecret:presignedUploadProxyBaseUrl:presignedUrlRewriter:)")));
- (void)configClientWithTokenBaseUrl:(NSString *)baseUrl token:(NSString *)token signatureSecret:(NSString *)signatureSecret expiresInSeconds:(int32_t)expiresInSeconds tokenProvider:(id<Zkbrain_parserBrainscapeTokenProvider> _Nullable)tokenProvider presignedUploadProxyBaseUrl:(NSString * _Nullable)presignedUploadProxyBaseUrl presignedUrlRewriter:(NSString *(^ _Nullable)(NSString *))presignedUrlRewriter __attribute__((swift_name("configClientWithToken(baseUrl:token:signatureSecret:expiresInSeconds:tokenProvider:presignedUploadProxyBaseUrl:presignedUrlRewriter:)")));
- (void)configureQualityThresholdsMinBaselineEffectiveSeconds:(int32_t)minBaselineEffectiveSeconds minTaskEffectiveSeconds:(int32_t)minTaskEffectiveSeconds minTotalEffectiveSeconds:(int32_t)minTotalEffectiveSeconds enforceValidation:(BOOL)enforceValidation requireBaseline:(BOOL)requireBaseline __attribute__((swift_name("configureQualityThresholds(minBaselineEffectiveSeconds:minTaskEffectiveSeconds:minTotalEffectiveSeconds:enforceValidation:requireBaseline:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)deletePendingBaselineBaselineId:(NSString *)baselineId completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("deletePendingBaseline(baselineId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)deletePendingSessionSessionId:(NSString *)sessionId deleteLocalFile:(BOOL)deleteLocalFile completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("deletePendingSession(sessionId:deleteLocalFile:completionHandler:)")));
- (void)detachBaseline __attribute__((swift_name("detachBaseline()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchBaselineDetailBaselineId:(int64_t)baselineId completionHandler:(void (^)(Zkbrain_parserUserBaselineResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchBaselineDetail(baselineId:completionHandler:)"))) __attribute__((deprecated("Legacy query-by-ID API has been replaced by fetchBaselineDetail(userId, deviceModel, sdkVersion) per API spec 5.2.4")));

/**
 * 5.2.4 获取用户基线详情 —— GET /api/v1/baseline/{userId}/{deviceModel}/{sdkVersion} (不存在返回 404 时返回 null)
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchBaselineDetailUserId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion completionHandler:(void (^)(Zkbrain_parserUserBaselineResponseData * _Nullable_result, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchBaselineDetail(userId:deviceModel:sdkVersion:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchCurrentDeviceSessionHistoryPage:(int32_t)page pageSize:(int32_t)pageSize status:(Zkbrain_parserInt * _Nullable)status completionHandler:(void (^)(Zkbrain_parserPaginatedSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchCurrentDeviceSessionHistory(page:pageSize:status:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchDeviceBySnSn:(NSString *)sn completionHandler:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchDeviceBySn(sn:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchDeviceListPage:(int32_t)page pageSize:(int32_t)pageSize userId:(NSString * _Nullable)userId sn:(NSString * _Nullable)sn createTimeStart:(NSString * _Nullable)createTimeStart createTimeEnd:(NSString * _Nullable)createTimeEnd completionHandler:(void (^)(Zkbrain_parserPaginatedDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchDeviceList(page:pageSize:userId:sn:createTimeStart:createTimeEnd:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchDevicesByUserIdUserId:(NSString *)userId completionHandler:(void (^)(NSArray<Zkbrain_parserDeviceResponseData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchDevicesByUserId(userId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchReportPresignSessionId:(NSString *)sessionId completionHandler:(void (^)(Zkbrain_parserReportPresignResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchReportPresign(sessionId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchSessionDetailSessionId:(NSString *)sessionId completionHandler:(void (^)(Zkbrain_parserSessionDetailResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchSessionDetail(sessionId:completionHandler:)")));

/**
 * 5.3.7 分页查询会话列表；[keyword]（原兼容参数名 [snFilter]）在服务端对 sessionId / clientId 做 OR 匹配
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchSessionHistoryPage:(int32_t)page pageSize:(int32_t)pageSize snFilter:(NSString * _Nullable)snFilter status:(Zkbrain_parserInt * _Nullable)status startTime:(NSString * _Nullable)startTime endTime:(NSString * _Nullable)endTime keyword:(NSString * _Nullable)keyword completionHandler:(void (^)(Zkbrain_parserPaginatedSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchSessionHistory(page:pageSize:snFilter:status:startTime:endTime:keyword:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchUserBaselinesUserId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset completionHandler:(void (^)(NSArray<Zkbrain_parserUserBaselineResponseData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchUserBaselines(userId:limit:offset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchUserSessionHistoryUserId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset completionHandler:(void (^)(NSArray<Zkbrain_parserSessionDetailResponseData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchUserSessionHistory(userId:limit:offset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)finishBaselineRecordingAndUploadMinUploadBytes:(int32_t)minUploadBytes pollUntilEnabled:(BOOL)pollUntilEnabled skipQualityCheck:(BOOL)skipQualityCheck pollIntervalMs:(int64_t)pollIntervalMs pollMaxWaitMs:(int64_t)pollMaxWaitMs onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress completionHandler:(void (^)(Zkbrain_parserCloudBaselineUploadResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("finishBaselineRecordingAndUpload(minUploadBytes:pollUntilEnabled:skipQualityCheck:pollIntervalMs:pollMaxWaitMs:onUploadProgress:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)finishRecordingAndUploadAutoUpload:(BOOL)autoUpload startProcess:(BOOL)startProcess pollResult:(BOOL)pollResult language:(NSString *)language pollIntervalMs:(int64_t)pollIntervalMs pollMaxWaitMs:(int64_t)pollMaxWaitMs skipQualityCheck:(BOOL)skipQualityCheck onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress onPollProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onPollProgress completionHandler:(void (^)(Zkbrain_parserCloudRecordExecutionResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("finishRecordingAndUpload(autoUpload:startProcess:pollResult:language:pollIntervalMs:pollMaxWaitMs:skipQualityCheck:onUploadProgress:onPollProgress:completionHandler:)")));
- (Zkbrain_parserInitSessionResponseData * _Nullable)getActiveSessionInfo __attribute__((swift_name("getActiveSessionInfo()")));
- (Zkbrain_parserBrainscapeApiClient * _Nullable)getApiClient __attribute__((swift_name("getApiClient()")));
- (Zkbrain_parserBaselineBundle * _Nullable)getAttachedBaseline __attribute__((swift_name("getAttachedBaseline()")));
- (int32_t)getEventsCount __attribute__((swift_name("getEventsCount()")));
- (NSArray<Zkbrain_parserEventRecord *> *)getEventsSnapshot __attribute__((swift_name("getEventsSnapshot()")));
- (Zkbrain_parserBaselineBundle * _Nullable)getLastExportedBaselineBundle __attribute__((swift_name("getLastExportedBaselineBundle()")));

/**
 * 查询指定用户在云端是否已存在【已启用 (status == 2)】的有效基线（对齐 5.2.4 三元组查询与 5.2.5 列表查询，404 自动视为 false）
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)hasCloudBaselineUserId:(NSString *)userId deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString * _Nullable)sdkVersion completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("hasCloudBaseline(userId:deviceModel:sdkVersion:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doInitBaselineUserId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion fileName:(NSString *)fileName completionHandler:(void (^)(Zkbrain_parserBaselinePresignResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("doInitBaseline(userId:deviceModel:sdkVersion:fileName:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doInitCloudSessionUserId:(NSString *)userId fileName:(NSString *)fileName fileSignature:(NSString * _Nullable)fileSignature sn:(NSString * _Nullable)sn completionHandler:(void (^)(Zkbrain_parserInitSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("doInitCloudSession(userId:fileName:fileSignature:sn:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listPendingBaselinesWithCompletionHandler:(void (^)(NSArray<Zkbrain_parserPendingCloudBaseline *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listPendingBaselines(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listPendingSessionsWithCompletionHandler:(void (^)(NSArray<Zkbrain_parserPendingCloudSession *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listPendingSessions(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)loginWithCompletionHandler:(void (^)(Zkbrain_parserTokenResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("login(completionHandler:)")));
- (void)markEventEvent:(Zkbrain_parserEventOptions *)event __attribute__((swift_name("markEvent(event:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)pollReportPresignUntilCompleteSessionId:(NSString *)sessionId intervalMs:(int64_t)intervalMs maxWaitMs:(int64_t)maxWaitMs onProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onProgress completionHandler:(void (^)(Zkbrain_parserReportPresignResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("pollReportPresignUntilComplete(sessionId:intervalMs:maxWaitMs:onProgress:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)registerDeviceDevice:(Zkbrain_parserDeviceRequest *)device completionHandler:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("registerDevice(device:completionHandler:)")));
- (void)resetOperationState __attribute__((swift_name("resetOperationState()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)resetRecordingWithCompletionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("resetRecording(completionHandler:)")));
- (NSString *)resolveDeviceModelExplicitModel:(NSString * _Nullable)explicitModel __attribute__((swift_name("resolveDeviceModel(explicitModel:)")));
- (NSString *)resolveSdkVersionExplicitVersion:(NSString * _Nullable)explicitVersion __attribute__((swift_name("resolveSdkVersion(explicitVersion:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)retryUploadLastBaselineUserId:(NSString *)userId deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString *)sdkVersion pollUntilEnabled:(BOOL)pollUntilEnabled onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress completionHandler:(void (^)(Zkbrain_parserCloudBaselineUploadResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("retryUploadLastBaseline(userId:deviceModel:sdkVersion:pollUntilEnabled:onUploadProgress:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)retryUploadPendingBaselineBaselineId:(NSString *)baselineId pollUntilEnabled:(BOOL)pollUntilEnabled pollIntervalMs:(int64_t)pollIntervalMs pollMaxWaitMs:(int64_t)pollMaxWaitMs onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress completionHandler:(void (^)(Zkbrain_parserCloudBaselineUploadResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("retryUploadPendingBaseline(baselineId:pollUntilEnabled:pollIntervalMs:pollMaxWaitMs:onUploadProgress:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)retryUploadPendingSessionSessionId:(NSString *)sessionId language:(NSString *)language pollResult:(BOOL)pollResult pollIntervalMs:(int64_t)pollIntervalMs pollMaxWaitMs:(int64_t)pollMaxWaitMs onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress onPollProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onPollProgress completionHandler:(void (^)(Zkbrain_parserCloudRecordExecutionResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("retryUploadPendingSession(sessionId:language:pollResult:pollIntervalMs:pollMaxWaitMs:onUploadProgress:onPollProgress:completionHandler:)")));
- (void)setApiClientClient:(Zkbrain_parserBrainscapeApiClient *)client __attribute__((swift_name("setApiClient(client:)")));
- (void)setExternalTokenToken:(NSString *)token signatureSecret:(NSString *)signatureSecret expiresInSeconds:(int32_t)expiresInSeconds baseUrl:(NSString *)baseUrl __attribute__((swift_name("setExternalToken(token:signatureSecret:expiresInSeconds:baseUrl:)")));
- (void)setFileSigningPrivateKeyPrivateKeyPem:(NSString * _Nullable)privateKeyPem __attribute__((swift_name("setFileSigningPrivateKey(privateKeyPem:)")));

/**
 * 配置移动端单域名存储直传代理（解决国内应用市场禁止多域名直连对象存储桶限制）
 */
- (void)setPresignedUploadProxyProxyBaseUrl:(NSString * _Nullable)proxyBaseUrl customRewriter:(NSString *(^ _Nullable)(NSString *))customRewriter __attribute__((swift_name("setPresignedUploadProxy(proxyBaseUrl:customRewriter:)")));
- (void)startBaselineOptions:(Zkbrain_parserBaselineOptions *)options __attribute__((swift_name("startBaseline(options:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)startBaselineRecordingUserId:(NSString *)userId sn:(NSString * _Nullable)sn deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString *)sdkVersion fileName:(NSString *)fileName qualityConfig:(Zkbrain_parserRecordQualityConfig * _Nullable)qualityConfig requireDeviceConnected:(BOOL)requireDeviceConnected forceRestart:(BOOL)forceRestart completionHandler:(void (^)(Zkbrain_parserInitSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("startBaselineRecording(userId:sn:deviceModel:sdkVersion:fileName:qualityConfig:requireDeviceConnected:forceRestart:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)startCloudSessionAnalysisSessionId:(NSString *)sessionId language:(NSString *)language completionHandler:(void (^)(Zkbrain_parserStartSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("startCloudSessionAnalysis(sessionId:language:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)startRecordingParams:(Zkbrain_parserCloudRecordStartParams *)params completionHandler:(void (^)(Zkbrain_parserInitSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("startRecording(params:completionHandler:)")));
- (void)startTaskOptions:(Zkbrain_parserTaskOptions *)options __attribute__((swift_name("startTask(options:)")));
- (void)stopBaseline __attribute__((swift_name("stopBaseline()")));
- (void)stopTaskTaskName:(NSString *)taskName __attribute__((swift_name("stopTask(taskName:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)submitBaselineUserId:(NSString *)userId fileKey:(NSString * _Nullable)fileKey deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion completionHandler:(void (^)(Zkbrain_parserBaselineAcceptedResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("submitBaseline(userId:fileKey:deviceModel:sdkVersion:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)syncAllPendingBaselinesPollUntilEnabled:(BOOL)pollUntilEnabled onItemProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *, NSString *))onItemProgress completionHandler:(void (^)(NSArray<id> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("syncAllPendingBaselines(pollUntilEnabled:onItemProgress:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)syncAllPendingSessionsLanguage:(NSString *)language pollResult:(BOOL)pollResult onItemProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *, NSString *))onItemProgress completionHandler:(void (^)(NSArray<id> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("syncAllPendingSessions(language:pollResult:onItemProgress:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)updateDeviceDeviceId:(NSString *)deviceId device:(Zkbrain_parserDeviceResponseData *)device completionHandler:(void (^)(Zkbrain_parserDeviceResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("updateDevice(deviceId:device:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)uploadBaselineBundleUserId:(NSString *)userId bundle:(Zkbrain_parserBaselineBundle *)bundle deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString *)sdkVersion fileName:(NSString * _Nullable)fileName minUploadBytes:(int32_t)minUploadBytes pollUntilEnabled:(BOOL)pollUntilEnabled pollIntervalMs:(int64_t)pollIntervalMs pollMaxWaitMs:(int64_t)pollMaxWaitMs onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress completionHandler:(void (^)(Zkbrain_parserCloudBaselineUploadResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("uploadBaselineBundle(userId:bundle:deviceModel:sdkVersion:fileName:minUploadBytes:pollUntilEnabled:pollIntervalMs:pollMaxWaitMs:onUploadProgress:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)uploadBaselineFilePresignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo fileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes fileName:(NSString *)fileName onProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onProgress completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("uploadBaselineFile(presignedInfo:fileBytes:fileName:onProgress:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)uploadSessionFilePresignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo fileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes fileName:(NSString *)fileName onProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onProgress completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("uploadSessionFile(presignedInfo:fileBytes:fileName:onProgress:completionHandler:)")));
- (Zkbrain_parserRecordQualityValidationResult *)validateRecordQualityOverrideConfig:(Zkbrain_parserRecordQualityConfig * _Nullable)overrideConfig __attribute__((swift_name("validateRecordQuality(overrideConfig:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainCloudRecordManager.Companion")))
@interface Zkbrain_parserZKBrainCloudRecordManagerCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainCloudRecordManagerCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) Zkbrain_parserZKBrainCloudRecordManager *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
@end


/**
 * 纯 Kotlin 工业级快速查表 CRC-32 校验器 (完全对齐 IEEE 802.3 与 PKWARE ZIP 标准)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainCrc32")))
@interface Zkbrain_parserZKBrainCrc32 : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainCrc32 *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 纯 Kotlin 工业级快速查表 CRC-32 校验器 (完全对齐 IEEE 802.3 与 PKWARE ZIP 标准)
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBrainCrc32 __attribute__((swift_name("init()")));
- (int64_t)calculateBytes:(Zkbrain_parserKotlinByteArray *)bytes __attribute__((swift_name("calculate(bytes:)")));
@end


/**
 * 🌟 实时脑电落盘采集管道 (ZKBrainDataPipeline)
 * 职责：
 * 1. 初始化会话物理 CSV 文件并持有长连接写盘流 (eeg_bands.csv, eeg_raw.csv, self_report.csv)
 * 2. 监听 ZKBrainManager.brainData 并流式追加 16 列全频段与接触质量
 * 3. 监听 ZKBrainManager.rawdata 并进行 512 采样点批量刷盘
 * 4. 负责安全平滑关闭并强制刷盘
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainDataPipeline")))
@interface Zkbrain_parserZKBrainDataPipeline : Zkbrain_parserBase

/**
 * 🌟 实时脑电落盘采集管道 (ZKBrainDataPipeline)
 * 职责：
 * 1. 初始化会话物理 CSV 文件并持有长连接写盘流 (eeg_bands.csv, eeg_raw.csv, self_report.csv)
 * 2. 监听 ZKBrainManager.brainData 并流式追加 16 列全频段与接触质量
 * 3. 监听 ZKBrainManager.rawdata 并进行 512 采样点批量刷盘
 * 4. 负责安全平滑关闭并强制刷盘
 */
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));

/**
 * 🌟 实时脑电落盘采集管道 (ZKBrainDataPipeline)
 * 职责：
 * 1. 初始化会话物理 CSV 文件并持有长连接写盘流 (eeg_bands.csv, eeg_raw.csv, self_report.csv)
 * 2. 监听 ZKBrainManager.brainData 并流式追加 16 列全频段与接触质量
 * 3. 监听 ZKBrainManager.rawdata 并进行 512 采样点批量刷盘
 * 4. 负责安全平滑关闭并强制刷盘
 */
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)closeStorageWithCompletionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("closeStorage(completionHandler:)")));

/**
 * 🌟 根据真实数据智能识别的标称区间，提取采样率偏离预期的异常秒数 (偏离 ±10% 以上记为异常秒)
 */
- (NSArray<Zkbrain_parserAbnormalFpsRecord *> *)getAbnormalSampleRatesOverrideExpectedFps:(int32_t)overrideExpectedFps __attribute__((swift_name("getAbnormalSampleRates(overrideExpectedFps:)")));
- (int32_t)getMeasuredSampleRate __attribute__((swift_name("getMeasuredSampleRate()")));
- (NSArray<Zkbrain_parserInt *> *)getSampleRatesPerSecond __attribute__((swift_name("getSampleRatesPerSecond()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doInitStorageSessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("doInitStorage(sessionFolder:completionHandler:)")));

/**
 * 🌟 根据实测平均采样率数据，智能锚定硬件当前运行的标称采样率 (如 512Hz / 256Hz / 128Hz)
 */
- (int32_t)resolveNominalFpsOverrideFps:(int32_t)overrideFps __attribute__((swift_name("resolveNominalFps(overrideFps:)")));
- (void)startPipelineScope:(id<Zkbrain_parserKotlinx_coroutines_coreCoroutineScope>)scope isRecording:(Zkbrain_parserBoolean *(^)(void))isRecording currentTimelineMs:(Zkbrain_parserLong *(^)(void))currentTimelineMs __attribute__((swift_name("startPipeline(scope:isRecording:currentTimelineMs:)")));
@end


/**
 * 🌟 录制事件追踪与自评量表管理器 (ZKBrainEventTracker)
 * 职责：
 * 1. 负责管理时间轴基准与相对时间计算 (currentTimelineMs)
 * 2. 负责缓冲事件标记 (eventsBuffer) 与自动维护基线/任务互斥状态
 * 3. 负责自评量表 (self_report.csv) 的格式化与落盘追加
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainEventTracker")))
@interface Zkbrain_parserZKBrainEventTracker : Zkbrain_parserBase
@property (readonly) int64_t startTimestamp __attribute__((swift_name("startTimestamp")));

/**
 * 🌟 录制事件追踪与自评量表管理器 (ZKBrainEventTracker)
 * 职责：
 * 1. 负责管理时间轴基准与相对时间计算 (currentTimelineMs)
 * 2. 负责缓冲事件标记 (eventsBuffer) 与自动维护基线/任务互斥状态
 * 3. 负责自评量表 (self_report.csv) 的格式化与落盘追加
 */
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));

/**
 * 🌟 录制事件追踪与自评量表管理器 (ZKBrainEventTracker)
 * 职责：
 * 1. 负责管理时间轴基准与相对时间计算 (currentTimelineMs)
 * 2. 负责缓冲事件标记 (eventsBuffer) 与自动维护基线/任务互斥状态
 * 3. 负责自评量表 (self_report.csv) 的格式化与落盘追加
 */
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (void)addSelfReportScope:(id<Zkbrain_parserKotlinx_coroutines_coreCoroutineScope>)scope sessionId:(NSString *)sessionId report:(Zkbrain_parserReportOptions *)report __attribute__((swift_name("addSelfReport(scope:sessionId:report:)")));
- (int64_t)currentTimelineMs __attribute__((swift_name("currentTimelineMs()")));
- (NSArray<Zkbrain_parserEventRecord *> *)getEventsSnapshot __attribute__((swift_name("getEventsSnapshot()")));
- (void)markEventIsRecording:(BOOL)isRecording event:(Zkbrain_parserEventOptions *)event __attribute__((swift_name("markEvent(isRecording:event:)")));
- (void)markInternalEventIsRecording:(BOOL)isRecording type:(NSString *)type name:(NSString *)name code:(int32_t)code extra:(NSString * _Nullable)extra __attribute__((swift_name("markInternalEvent(isRecording:type:name:code:extra:)")));
- (void)resetTimelineStartMs:(int64_t)startMs __attribute__((swift_name("resetTimeline(startMs:)")));
- (void)startBaselineIsRecording:(BOOL)isRecording options:(Zkbrain_parserBaselineOptions *)options __attribute__((swift_name("startBaseline(isRecording:options:)")));
- (void)startTaskIsRecording:(BOOL)isRecording options:(Zkbrain_parserTaskOptions *)options __attribute__((swift_name("startTask(isRecording:options:)")));
- (void)stopBaselineIsRecording:(BOOL)isRecording __attribute__((swift_name("stopBaseline(isRecording:)")));
- (void)stopTaskIsRecording:(BOOL)isRecording taskName:(NSString *)taskName __attribute__((swift_name("stopTask(isRecording:taskName:)")));
@end


/**
 * 纯 Kotlin Multiplatform 零依赖工业级标准 ZIP 归档引擎 (MiniZip)
 *
 * 核心设计目标：
 * 1. 100% 严格遵循 PKWARE ZIP 官方规范 (RFC 1951 / APPNOTE.TXT)，确保 Python zipfile.ZipFile 100% 完美解析；
 * 2. 纯内存安全组装，杜绝任何第三方虚拟文件系统 (Vfs) 挂载、底层文件句柄锁泄漏与截断风险；
 * 3. 严格扁平归档：只将指定业务文件置于 ZIP 根目录，绝不夹带任何父级目录或隐藏临时碎片；
 * 4. 彻底解决基线复用等大文件会话在 Android / iOS 真机上引发的 zipfile.BadZipFile: File is not a zip file 致命异常。
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainMiniZip")))
@interface Zkbrain_parserZKBrainMiniZip : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserZKBrainMiniZipCompanion *companion __attribute__((swift_name("companion")));

/**
 * 纯 Kotlin Multiplatform 零依赖工业级标准 ZIP 归档引擎 (MiniZip)
 *
 * 核心设计目标：
 * 1. 100% 严格遵循 PKWARE ZIP 官方规范 (RFC 1951 / APPNOTE.TXT)，确保 Python zipfile.ZipFile 100% 完美解析；
 * 2. 纯内存安全组装，杜绝任何第三方虚拟文件系统 (Vfs) 挂载、底层文件句柄锁泄漏与截断风险；
 * 3. 严格扁平归档：只将指定业务文件置于 ZIP 根目录，绝不夹带任何父级目录或隐藏临时碎片；
 * 4. 彻底解决基线复用等大文件会话在 Android / iOS 真机上引发的 zipfile.BadZipFile: File is not a zip file 致命异常。
 */
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));

/**
 * 纯 Kotlin Multiplatform 零依赖工业级标准 ZIP 归档引擎 (MiniZip)
 *
 * 核心设计目标：
 * 1. 100% 严格遵循 PKWARE ZIP 官方规范 (RFC 1951 / APPNOTE.TXT)，确保 Python zipfile.ZipFile 100% 完美解析；
 * 2. 纯内存安全组装，杜绝任何第三方虚拟文件系统 (Vfs) 挂载、底层文件句柄锁泄漏与截断风险；
 * 3. 严格扁平归档：只将指定业务文件置于 ZIP 根目录，绝不夹带任何父级目录或隐藏临时碎片；
 * 4. 彻底解决基线复用等大文件会话在 Android / iOS 真机上引发的 zipfile.BadZipFile: File is not a zip file 致命异常。
 */
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));

/**
 * 添加二进制文件 (默认开启 Deflate 压缩；压缩后未变小时自动回退 Store)
 */
- (void)addFileFilename:(NSString *)filename data:(Zkbrain_parserKotlinByteArray *)data compress:(BOOL)compress __attribute__((swift_name("addFile(filename:data:compress:)")));

/**
 * 添加 UTF-8 文本文件
 */
- (void)addFileFilename:(NSString *)filename text:(NSString *)text compress:(BOOL)compress __attribute__((swift_name("addFile(filename:text:compress:)")));

/**
 * 在内存中构建 100% 合规的标准 ZIP 字节流
 * @param minSizeBytes 可选最小 ZIP 字节数；当原始包小于该阈值时，通过标准 PKWARE Local Header Extra Field (`0x4B5A`) 对齐，
 *        不修改任何业务文件内容与哈希，不追加任何多余条目，且保持 EOCD 位于末尾 22 字节，100% 兼容 Python zipfile / Java ZipInputStream。
 */
- (Zkbrain_parserKotlinByteArray *)buildMinSizeBytes:(int32_t)minSizeBytes __attribute__((swift_name("build(minSizeBytes:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainMiniZip.Companion")))
@interface Zkbrain_parserZKBrainMiniZipCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainMiniZipCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 纯内存无损解析 Store 模式 ZIP 字节流中的所有条目 (用于离线会话转正时的无损重签与重加密)
 */
- (Zkbrain_parserMutableDictionary<NSString *, Zkbrain_parserKotlinByteArray *> *)extractEntriesZipBytes:(Zkbrain_parserKotlinByteArray *)zipBytes __attribute__((swift_name("extractEntries(zipBytes:)")));

/**
 * 严格按清单安全打包 Session 沙盒目录下的指定标准业务文件
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)packSessionFolderSessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder filesToPack:(NSArray<NSString *> *)filesToPack compress:(BOOL)compress minSizeBytes:(int32_t)minSizeBytes maxSizeBytes:(int32_t)maxSizeBytes completionHandler:(void (^)(Zkbrain_parserKotlinByteArray * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("packSessionFolder(sessionFolder:filesToPack:compress:minSizeBytes:maxSizeBytes:completionHandler:)")));
@end


/**
 * 🌟 脑电录制与云端业务统一管理器 (ZKBrainRecordManager)
 * 业务门面 (Facade)，原生涵盖【个人版】与【企业版】两套业务形态。
 * 委托：
 * - [ZKBrainBaselineStitcher]: 跨会话三表基线缝合
 * - [ZKBrainRecordPacker]: 核心防篡改摘要、签名、异步压缩与数字信封加密
 * - [ZKBrainRecordUploader]: S3 预签名直传、算法分析与轮询
 * - [ZKBrainDataPipeline]: 蓝牙实时数据落盘管道
 * - [ZKBrainEventTracker]: 事件打标与自评量表管理
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainRecordManager")))
@interface Zkbrain_parserZKBrainRecordManager : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserZKBrainRecordManagerCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *baseStoragePath __attribute__((swift_name("baseStoragePath")));
@property NSString *baseUrl __attribute__((swift_name("baseUrl")));
@property (readonly) NSString *clientKey __attribute__((swift_name("clientKey")));
@property (readonly) NSString *clientSecret __attribute__((swift_name("clientSecret")));
@property int32_t currentSampleRate __attribute__((swift_name("currentSampleRate")));
@property (readonly) Zkbrain_parserBrainscapeEnterpriseApiClient *enterpriseApiClient __attribute__((swift_name("enterpriseApiClient")));
@property BOOL isPersonalMode __attribute__((swift_name("isPersonalMode")));
@property (readonly) BOOL isRecording __attribute__((swift_name("isRecording")));
@property (readonly) NSString *lastEncryptedAesKeyBase64 __attribute__((swift_name("lastEncryptedAesKeyBase64")));
@property (readonly) NSString *lastIvBase64 __attribute__((swift_name("lastIvBase64")));
@property (readonly) Zkbrain_parserRecordResult * _Nullable lastRecordResult __attribute__((swift_name("lastRecordResult")));
@property (readonly) Zkbrain_parserBrainscapeMobileApiClient *mobileApiClient __attribute__((swift_name("mobileApiClient")));
@property (setter=setServerPublicKeyPem_:) NSString *serverPublicKeyPem __attribute__((swift_name("serverPublicKeyPem")));
- (void)addSelfReportReport:(Zkbrain_parserReportOptions *)report __attribute__((swift_name("addSelfReport(report:)")));
- (void)attachBaselineBundle:(Zkbrain_parserBaselineBundle *)bundle fileName:(NSString *)fileName baselineId:(NSString * _Nullable)baselineId __attribute__((swift_name("attachBaseline(bundle:fileName:baselineId:)")));
- (Zkbrain_parserBaselineBundle *)attachBaselineFromJsonJsonString:(NSString *)jsonString __attribute__((swift_name("attachBaselineFromJson(jsonString:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)changePasswordCurrentPassword:(NSString *)currentPassword newPassword:(NSString *)newPassword completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("changePassword(currentPassword:newPassword:completionHandler:)")));
- (void)configClientBaseUrl:(NSString *)baseUrl clientKey:(NSString *)clientKey clientSecret:(NSString *)clientSecret __attribute__((swift_name("configClient(baseUrl:clientKey:clientSecret:)")));
- (void)configClientWithIdBaseUrl:(NSString *)baseUrl clientId:(NSString *)clientId clientSecret:(NSString *)clientSecret __attribute__((swift_name("configClientWithId(baseUrl:clientId:clientSecret:)")));
- (void)configClientWithTokenBaseUrl:(NSString *)baseUrl token:(NSString *)token signatureSecret:(NSString *)signatureSecret expiresInSeconds:(int32_t)expiresInSeconds tokenProvider:(id<Zkbrain_parserBrainscapeTokenProvider> _Nullable)tokenProvider __attribute__((swift_name("configClientWithToken(baseUrl:token:signatureSecret:expiresInSeconds:tokenProvider:)")));
- (void)detachBaseline __attribute__((swift_name("detachBaseline()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchCloudReportListPage:(int32_t)page pageSize:(int32_t)pageSize status:(Zkbrain_parserInt * _Nullable)status completionHandler:(void (^)(Zkbrain_parserPaginatedSessionResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchCloudReportList(page:pageSize:status:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchReportHtmlSessionId:(NSString *)sessionId lang:(NSString *)lang completionHandler:(void (^)(NSString * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchReportHtml(sessionId:lang:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)fetchSessionDetailSessionId:(NSString *)sessionId completionHandler:(void (^)(Zkbrain_parserSessionDetailResponseData * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("fetchSessionDetail(sessionId:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)finishRecordingOptions:(Zkbrain_parserFinishRecordOptions * _Nullable)options completionHandler:(void (^)(NSString * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("finishRecording(options:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)finishRecordingAndUploadAutoUpload:(BOOL)autoUpload startProcess:(BOOL)startProcess pollResult:(BOOL)pollResult targetZipPath:(NSString * _Nullable)targetZipPath completionHandler:(void (^)(Zkbrain_parserCloudRecordExecutionResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("finishRecordingAndUpload(autoUpload:startProcess:pollResult:targetZipPath:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)finishRecordingWithResultOptions:(Zkbrain_parserFinishRecordOptions * _Nullable)options completionHandler:(void (^)(Zkbrain_parserRecordResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("finishRecordingWithResult(options:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getAccountMeWithCompletionHandler:(void (^)(Zkbrain_parserMobileUserAccount * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getAccountMe(completionHandler:)")));
- (Zkbrain_parserBaselineBundle * _Nullable)getAttachedBaseline __attribute__((swift_name("getAttachedBaseline()")));
- (Zkbrain_parserRecordContextParams * _Nullable)getRecordSessionContext __attribute__((swift_name("getRecordSessionContext()")));
- (NSString *)getReportHtmlUrlSessionId:(NSString *)sessionId lang:(NSString *)lang __attribute__((swift_name("getReportHtmlUrl(sessionId:lang:)")));
- (BOOL)hasAttachedBaseline __attribute__((swift_name("hasAttachedBaseline()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)loginMobileEmail:(NSString *)email password:(NSString *)password completionHandler:(void (^)(Zkbrain_parserMobileLoginResponse * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("loginMobile(email:password:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)logoutMobileWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("logoutMobile(completionHandler:)")));
- (void)markEventEvent:(Zkbrain_parserEventOptions *)event __attribute__((swift_name("markEvent(event:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)registerMobileEmail:(NSString *)email password:(NSString *)password name:(NSString *)name completionHandler:(void (^)(Zkbrain_parserMobileRegisterResponse * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("registerMobile(email:password:name:completionHandler:)")));
- (void)setRecordSessionContextParams:(Zkbrain_parserRecordContextParams *)params __attribute__((swift_name("setRecordSessionContext(params:)")));
- (void)setServerPublicKeyPem:(NSString *)pem __attribute__((swift_name("setServerPublicKey(pem:)")));
- (void)startBaselineOptions:(Zkbrain_parserBaselineOptions *)options __attribute__((swift_name("startBaseline(options:)")));
- (void)startRecording __attribute__((swift_name("startRecording()")));
- (void)startTaskOptions:(Zkbrain_parserTaskOptions *)options __attribute__((swift_name("startTask(options:)")));
- (void)stopBaseline __attribute__((swift_name("stopBaseline()")));
- (void)stopTaskTaskName:(NSString *)taskName __attribute__((swift_name("stopTask(taskName:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)updateProfileName:(NSString *)name completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("updateProfile(name:completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainRecordManager.Companion")))
@interface Zkbrain_parserZKBrainRecordManagerCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainRecordManagerCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) Zkbrain_parserZKBrainRecordManager *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
@end


/**
 * 🌟 录制数据封包与数字信封加密引擎 (ZKBrainRecordPacker)
 * 职责：
 * 1. 负责组装 meta.json (设备、SDK、起止时间与阶段标记)
 * 2. 负责计算 4 核心数据文件 SHA-256 防篡改摘要与 ECDSA 数字签名 (signature.json)
 * 3. 负责执行跨平台异步压缩与 ZIP 内部虚拟文件系统完整性探针校验
 * 4. 负责安全销毁沙盒明文数据
 * 5. 负责根据模式自动输出企业版数字信封加密 ZIP 或个人版明文 ZIP
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainRecordPacker")))
@interface Zkbrain_parserZKBrainRecordPacker : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainRecordPacker *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 🌟 录制数据封包与数字信封加密引擎 (ZKBrainRecordPacker)
 * 职责：
 * 1. 负责组装 meta.json (设备、SDK、起止时间与阶段标记)
 * 2. 负责计算 4 核心数据文件 SHA-256 防篡改摘要与 ECDSA 数字签名 (signature.json)
 * 3. 负责执行跨平台异步压缩与 ZIP 内部虚拟文件系统完整性探针校验
 * 4. 负责安全销毁沙盒明文数据
 * 5. 负责根据模式自动输出企业版数字信封加密 ZIP 或个人版明文 ZIP
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBrainRecordPacker __attribute__((swift_name("init()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)packSessionContext:(Zkbrain_parserRecordContextParams *)context sessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder baseDir:(Zkbrain_parserKorlibs_io_vfsVfsFile *)baseDir startTimestamp:(int64_t)startTimestamp endTimeMs:(int64_t)endTimeMs currentSampleRate:(int32_t)currentSampleRate measuredSampleRate:(int32_t)measuredSampleRate sampleRatesPerSecond:(NSArray<Zkbrain_parserInt *> *)sampleRatesPerSecond abnormalSampleRates:(NSArray<Zkbrain_parserAbnormalFpsRecord *> *)abnormalSampleRates stitchResult:(Zkbrain_parserLocalBaselineStitchResult *)stitchResult isPersonalMode:(BOOL)isPersonalMode options:(Zkbrain_parserFinishRecordOptions * _Nullable)options serverPublicKeyPem:(NSString *)serverPublicKeyPem baselineId:(NSString * _Nullable)baselineId isBaselineSession:(BOOL)isBaselineSession jsonFormat:(Zkbrain_parserKotlinx_serialization_jsonJson *)jsonFormat completionHandler:(void (^)(Zkbrain_parserRecordResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("packSession(context:sessionFolder:baseDir:startTimestamp:endTimeMs:currentSampleRate:measuredSampleRate:sampleRatesPerSecond:abnormalSampleRates:stitchResult:isPersonalMode:options:serverPublicKeyPem:baselineId:isBaselineSession:jsonFormat:completionHandler:)")));
@end


/**
 * 🌟 录制数据云端直传与算法轮询引擎 (ZKBrainRecordUploader)
 * 职责：
 * 1. 负责向云端后端初始化录制会话 (POST /api/v1/session/init)
 * 2. 负责直传预签名存储节点 (PUT presignedUrl)
 * 3. 负责触发云端算法分析 (POST /api/v1/session/{sessionId})
 * 4. 负责按需轮询并解析最终分析报告 (pollSessionUntilComplete)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainRecordUploader")))
@interface Zkbrain_parserZKBrainRecordUploader : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainRecordUploader *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 🌟 录制数据云端直传与算法轮询引擎 (ZKBrainRecordUploader)
 * 职责：
 * 1. 负责向云端后端初始化录制会话 (POST /api/v1/session/init)
 * 2. 负责直传预签名存储节点 (PUT presignedUrl)
 * 3. 负责触发云端算法分析 (POST /api/v1/session/{sessionId})
 * 4. 负责按需轮询并解析最终分析报告 (pollSessionUntilComplete)
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)zKBrainRecordUploader __attribute__((swift_name("init()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)uploadAndAnalyzeTargetZip:(Zkbrain_parserKorlibs_io_vfsVfsFile *)targetZip targetSessionId:(NSString *)targetSessionId isPersonalMode:(BOOL)isPersonalMode mobileApiClient:(Zkbrain_parserBrainscapeMobileApiClient *)mobileApiClient enterpriseApiClient:(Zkbrain_parserBrainscapeEnterpriseApiClient *)enterpriseApiClient autoUpload:(BOOL)autoUpload startProcess:(BOOL)startProcess pollResult:(BOOL)pollResult completionHandler:(void (^)(Zkbrain_parserCloudRecordExecutionResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("uploadAndAnalyze(targetZip:targetSessionId:isPersonalMode:mobileApiClient:enterpriseApiClient:autoUpload:startProcess:pollResult:completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ExperimentRepository")))
@interface Zkbrain_parserExperimentRepository : Zkbrain_parserBase
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> experimentState __attribute__((swift_name("experimentState")));
- (instancetype)initWithScope:(id<Zkbrain_parserKotlinx_coroutines_coreCoroutineScope>)scope __attribute__((swift_name("init(scope:)"))) __attribute__((objc_designated_initializer));
- (void)onDisconnectBciOnlyClicked __attribute__((swift_name("onDisconnectBciOnlyClicked()")));
- (void)onDisconnectWatchOnlyClicked __attribute__((swift_name("onDisconnectWatchOnlyClicked()")));
- (void)onStopAllClicked __attribute__((swift_name("onStopAllClicked()")));

/**
 * 1. 动态启动流程：支持单设备或双设备任意组合启动
 * @param watchMac 手表的 MAC/UUID (如果用户没选，传 null 或空字符串)
 * @param bciMac 脑机的 MAC/UUID (如果用户没选，传 null 或空字符串)
 */
- (void)startSystemWatchMac:(NSString * _Nullable)watchMac bciMac:(NSString * _Nullable)bciMac userProfile:(Zkbrain_parserWatchUserProfile * _Nullable)userProfile __attribute__((swift_name("startSystem(watchMac:bciMac:userProfile:)")));

/**
 * 3. 动态停止流程：支持单独断开某一设备，或全部断开
 * @param stopWatch 是否断开手表 (默认 true)
 * @param stopBci 是否断开脑机 (默认 true)
 */
- (void)stopSystemStopWatch:(BOOL)stopWatch stopBci:(BOOL)stopBci __attribute__((swift_name("stopSystem(stopWatch:stopBci:)")));

/**
 * 2. 🌟 动态控制测量项：用户在 UI 选择哪种，就触发哪种
 * * @param type 想要测量的指标枚举
 * @param isOpen 开启或关闭
 * @param intervalMin 测量频率 (分钟)。如果只选一种，传 1~5 都可以；如果选了 3 种，必须传 >= 4。
 */
- (void)toggleWatchMeasurementType:(Zkbrain_parserWatchMeasureType *)type isOpen:(BOOL)isOpen intervalMin:(int32_t)intervalMin __attribute__((swift_name("toggleWatchMeasurement(type:isOpen:intervalMin:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ExperimentRepository.CombinedState")))
@interface Zkbrain_parserExperimentRepositoryCombinedState : Zkbrain_parserBase
@property (readonly) int32_t attention __attribute__((swift_name("attention")));
@property (readonly) int32_t heartRate __attribute__((swift_name("heartRate")));
@property (readonly) BOOL isBciConnected __attribute__((swift_name("isBciConnected")));
@property (readonly) BOOL isWatchConnected __attribute__((swift_name("isWatchConnected")));
@property (readonly) int32_t meditation __attribute__((swift_name("meditation")));
- (instancetype)initWithAttention:(int32_t)attention meditation:(int32_t)meditation heartRate:(int32_t)heartRate isWatchConnected:(BOOL)isWatchConnected isBciConnected:(BOOL)isBciConnected __attribute__((swift_name("init(attention:meditation:heartRate:isWatchConnected:isBciConnected:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserExperimentRepositoryCombinedState *)doCopyAttention:(int32_t)attention meditation:(int32_t)meditation heartRate:(int32_t)heartRate isWatchConnected:(BOOL)isWatchConnected isBciConnected:(BOOL)isBciConnected __attribute__((swift_name("doCopy(attention:meditation:heartRate:isWatchConnected:isBciConnected:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((swift_name("ScentData")))
@interface Zkbrain_parserScentData : Zkbrain_parserBase
@end


/** 16. 控制指令回执 ACK/NACK */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentAck")))
@interface Zkbrain_parserScentAck : Zkbrain_parserScentData
@property (readonly) int32_t commandId __attribute__((swift_name("commandId")));
@property (readonly) BOOL isSuccess __attribute__((swift_name("isSuccess")));
- (instancetype)initWithCommandId:(int32_t)commandId isSuccess:(BOOL)isSuccess __attribute__((swift_name("init(commandId:isSuccess:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentAck *)doCopyCommandId:(int32_t)commandId isSuccess:(BOOL)isSuccess __attribute__((swift_name("doCopy(commandId:isSuccess:)")));

/** 16. 控制指令回执 ACK/NACK */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 16. 控制指令回执 ACK/NACK */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 16. 控制指令回执 ACK/NACK */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 7. 当前工作的气泵序号 (0x07) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentActivePump")))
@interface Zkbrain_parserScentActivePump : Zkbrain_parserScentData
@property (readonly) int32_t pumpIndex __attribute__((swift_name("pumpIndex")));
- (instancetype)initWithPumpIndex:(int32_t)pumpIndex __attribute__((swift_name("init(pumpIndex:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentActivePump *)doCopyPumpIndex:(int32_t)pumpIndex __attribute__((swift_name("doCopy(pumpIndex:)")));

/** 7. 当前工作的气泵序号 (0x07) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 7. 当前工作的气泵序号 (0x07) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 7. 当前工作的气泵序号 (0x07) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 10. 所有工作状态综合信息 (0x0A) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentAllStatus")))
@interface Zkbrain_parserScentAllStatus : Zkbrain_parserScentData
@property (readonly) Zkbrain_parserScentFanLightStatus *fanLight __attribute__((swift_name("fanLight")));
@property (readonly) Zkbrain_parserScentPowerState *powerState __attribute__((swift_name("powerState")));
@property (readonly) Zkbrain_parserScentHostTime *time __attribute__((swift_name("time")));
@property (readonly) Zkbrain_parserScentWorkStatus *workStatus __attribute__((swift_name("workStatus")));
- (instancetype)initWithTime:(Zkbrain_parserScentHostTime *)time fanLight:(Zkbrain_parserScentFanLightStatus *)fanLight powerState:(Zkbrain_parserScentPowerState *)powerState workStatus:(Zkbrain_parserScentWorkStatus *)workStatus __attribute__((swift_name("init(time:fanLight:powerState:workStatus:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentAllStatus *)doCopyTime:(Zkbrain_parserScentHostTime *)time fanLight:(Zkbrain_parserScentFanLightStatus *)fanLight powerState:(Zkbrain_parserScentPowerState *)powerState workStatus:(Zkbrain_parserScentWorkStatus *)workStatus __attribute__((swift_name("doCopy(time:fanLight:powerState:workStatus:)")));

/** 10. 所有工作状态综合信息 (0x0A) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 10. 所有工作状态综合信息 (0x0A) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 10. 所有工作状态综合信息 (0x0A) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 1. 蓝牙密码及名称 (0x01) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentBluetoothInfo")))
@interface Zkbrain_parserScentBluetoothInfo : Zkbrain_parserScentData
@property (readonly) NSString *deviceName __attribute__((swift_name("deviceName")));
@property (readonly) NSString *password __attribute__((swift_name("password")));
- (instancetype)initWithPassword:(NSString *)password deviceName:(NSString *)deviceName __attribute__((swift_name("init(password:deviceName:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentBluetoothInfo *)doCopyPassword:(NSString *)password deviceName:(NSString *)deviceName __attribute__((swift_name("doCopy(password:deviceName:)")));

/** 1. 蓝牙密码及名称 (0x01) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 1. 蓝牙密码及名称 (0x01) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 1. 蓝牙密码及名称 (0x01) */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentConnectionState")))
@interface Zkbrain_parserScentConnectionState : Zkbrain_parserKotlinEnum<Zkbrain_parserScentConnectionState *>
@property (class, readonly) Zkbrain_parserScentConnectionState *disconnected __attribute__((swift_name("disconnected")));
@property (class, readonly) Zkbrain_parserScentConnectionState *scanning __attribute__((swift_name("scanning")));
@property (class, readonly) Zkbrain_parserScentConnectionState *scannstop __attribute__((swift_name("scannstop")));
@property (class, readonly) Zkbrain_parserScentConnectionState *connecting __attribute__((swift_name("connecting")));
@property (class, readonly) Zkbrain_parserScentConnectionState *connected __attribute__((swift_name("connected")));
@property (class, readonly) Zkbrain_parserScentConnectionState *discoveringServices __attribute__((swift_name("discoveringServices")));
@property (class, readonly) Zkbrain_parserScentConnectionState *ready __attribute__((swift_name("ready")));
@property (class, readonly) Zkbrain_parserScentConnectionState *error __attribute__((swift_name("error")));
@property (class, readonly) NSArray<Zkbrain_parserScentConnectionState *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserScentConnectionState *> *)values __attribute__((swift_name("values()")));
@end


/** 15. 设备故障报警 (0xF0) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentDeviceError")))
@interface Zkbrain_parserScentDeviceError : Zkbrain_parserScentData
@property (readonly) NSString *errorDescription __attribute__((swift_name("errorDescription")));
- (instancetype)initWithErrorDescription:(NSString *)errorDescription __attribute__((swift_name("init(errorDescription:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentDeviceError *)doCopyErrorDescription:(NSString *)errorDescription __attribute__((swift_name("doCopy(errorDescription:)")));

/** 15. 设备故障报警 (0xF0) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 15. 设备故障报警 (0xF0) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 15. 设备故障报警 (0xF0) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 12. 设备基本信息 (0x0B) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentDeviceInfo")))
@interface Zkbrain_parserScentDeviceInfo : Zkbrain_parserScentData
@property (readonly) NSString *deviceModel __attribute__((swift_name("deviceModel")));
@property (readonly) NSString *deviceVersion __attribute__((swift_name("deviceVersion")));
@property (readonly) NSString *imei __attribute__((swift_name("imei")));
@property (readonly) int32_t modelByte __attribute__((swift_name("modelByte")));
@property (readonly) int32_t netModuleType __attribute__((swift_name("netModuleType")));
- (instancetype)initWithDeviceModel:(NSString *)deviceModel deviceVersion:(NSString *)deviceVersion modelByte:(int32_t)modelByte netModuleType:(int32_t)netModuleType imei:(NSString *)imei __attribute__((swift_name("init(deviceModel:deviceVersion:modelByte:netModuleType:imei:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentDeviceInfo *)doCopyDeviceModel:(NSString *)deviceModel deviceVersion:(NSString *)deviceVersion modelByte:(int32_t)modelByte netModuleType:(int32_t)netModuleType imei:(NSString *)imei __attribute__((swift_name("doCopy(deviceModel:deviceVersion:modelByte:netModuleType:imei:)")));

/** 12. 设备基本信息 (0x0B) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 12. 设备基本信息 (0x0B) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 12. 设备基本信息 (0x0B) */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentDisconnectEvent")))
@interface Zkbrain_parserScentDisconnectEvent : Zkbrain_parserBase
@property (readonly) Zkbrain_parserZKBrainDevice *device __attribute__((swift_name("device")));
@property (readonly) Zkbrain_parserScentDisconnectReason *reason __attribute__((swift_name("reason")));
- (instancetype)initWithDevice:(Zkbrain_parserZKBrainDevice *)device reason:(Zkbrain_parserScentDisconnectReason *)reason __attribute__((swift_name("init(device:reason:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentDisconnectEvent *)doCopyDevice:(Zkbrain_parserZKBrainDevice *)device reason:(Zkbrain_parserScentDisconnectReason *)reason __attribute__((swift_name("doCopy(device:reason:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentDisconnectReason")))
@interface Zkbrain_parserScentDisconnectReason : Zkbrain_parserKotlinEnum<Zkbrain_parserScentDisconnectReason *>
@property (class, readonly) Zkbrain_parserScentDisconnectReason *normal __attribute__((swift_name("normal")));
@property (class, readonly) Zkbrain_parserScentDisconnectReason *linkLoss __attribute__((swift_name("linkLoss")));
@property (class, readonly) Zkbrain_parserScentDisconnectReason *systemError __attribute__((swift_name("systemError")));
@property (class, readonly) NSArray<Zkbrain_parserScentDisconnectReason *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserScentDisconnectReason *> *)values __attribute__((swift_name("values()")));
@end


/** 4. 剩余精油量 (0x13) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentEssentialOilVolume")))
@interface Zkbrain_parserScentEssentialOilVolume : Zkbrain_parserScentData
@property (readonly) int32_t oilVolumeGrams __attribute__((swift_name("oilVolumeGrams")));
- (instancetype)initWithOilVolumeGrams:(int32_t)oilVolumeGrams __attribute__((swift_name("init(oilVolumeGrams:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentEssentialOilVolume *)doCopyOilVolumeGrams:(int32_t)oilVolumeGrams __attribute__((swift_name("doCopy(oilVolumeGrams:)")));

/** 4. 剩余精油量 (0x13) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 4. 剩余精油量 (0x13) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 4. 剩余精油量 (0x13) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 3. 风扇与彩灯状态 (0x03) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentFanLightStatus")))
@interface Zkbrain_parserScentFanLightStatus : Zkbrain_parserScentData
@property (readonly) BOOL fanEnabled __attribute__((swift_name("fanEnabled")));
@property (readonly) BOOL lightEnabled __attribute__((swift_name("lightEnabled")));
- (instancetype)initWithFanEnabled:(BOOL)fanEnabled lightEnabled:(BOOL)lightEnabled __attribute__((swift_name("init(fanEnabled:lightEnabled:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentFanLightStatus *)doCopyFanEnabled:(BOOL)fanEnabled lightEnabled:(BOOL)lightEnabled __attribute__((swift_name("doCopy(fanEnabled:lightEnabled:)")));

/** 3. 风扇与彩灯状态 (0x03) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 3. 风扇与彩灯状态 (0x03) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 3. 风扇与彩灯状态 (0x03) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 工作频率子项 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentFrequencySegment")))
@interface Zkbrain_parserScentFrequencySegment : Zkbrain_parserBase
@property (readonly) BOOL isEnabled __attribute__((swift_name("isEnabled")));
@property (readonly) int32_t pauseSec __attribute__((swift_name("pauseSec")));
@property (readonly) int32_t pumpIndex __attribute__((swift_name("pumpIndex")));
@property (readonly) int32_t workSec __attribute__((swift_name("workSec")));
- (instancetype)initWithWorkSec:(int32_t)workSec pauseSec:(int32_t)pauseSec pumpIndex:(int32_t)pumpIndex isEnabled:(BOOL)isEnabled __attribute__((swift_name("init(workSec:pauseSec:pumpIndex:isEnabled:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentFrequencySegment *)doCopyWorkSec:(int32_t)workSec pauseSec:(int32_t)pauseSec pumpIndex:(int32_t)pumpIndex isEnabled:(BOOL)isEnabled __attribute__((swift_name("doCopy(workSec:pauseSec:pumpIndex:isEnabled:)")));

/** 工作频率子项 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 工作频率子项 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 工作频率子项 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 2. 主机时间日期 (0x02) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentHostTime")))
@interface Zkbrain_parserScentHostTime : Zkbrain_parserScentData
@property (readonly) int32_t day __attribute__((swift_name("day")));
@property (readonly) int32_t dayOfWeek __attribute__((swift_name("dayOfWeek")));
@property (readonly) int32_t hour __attribute__((swift_name("hour")));
@property (readonly) int32_t minute __attribute__((swift_name("minute")));
@property (readonly) int32_t month __attribute__((swift_name("month")));
@property (readonly) int32_t second __attribute__((swift_name("second")));
@property (readonly) int32_t year __attribute__((swift_name("year")));
- (instancetype)initWithYear:(int32_t)year month:(int32_t)month day:(int32_t)day hour:(int32_t)hour minute:(int32_t)minute second:(int32_t)second dayOfWeek:(int32_t)dayOfWeek __attribute__((swift_name("init(year:month:day:hour:minute:second:dayOfWeek:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentHostTime *)doCopyYear:(int32_t)year month:(int32_t)month day:(int32_t)day hour:(int32_t)hour minute:(int32_t)minute second:(int32_t)second dayOfWeek:(int32_t)dayOfWeek __attribute__((swift_name("doCopy(year:month:day:hour:minute:second:dayOfWeek:)")));

/** 2. 主机时间日期 (0x02) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 2. 主机时间日期 (0x02) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 2. 主机时间日期 (0x02) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 11. MAC地址 (0x0C) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentMacAddress")))
@interface Zkbrain_parserScentMacAddress : Zkbrain_parserScentData
@property (readonly) NSString *macAddress __attribute__((swift_name("macAddress")));
- (instancetype)initWithMacAddress:(NSString *)macAddress __attribute__((swift_name("init(macAddress:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentMacAddress *)doCopyMacAddress:(NSString *)macAddress __attribute__((swift_name("doCopy(macAddress:)")));

/** 11. MAC地址 (0x0C) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 11. MAC地址 (0x0C) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 11. MAC地址 (0x0C) */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentManager")))
@interface Zkbrain_parserScentManager : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserScentManager *shared __attribute__((swift_name("shared")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> scentConnState __attribute__((swift_name("scentConnState")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> scentConnectedDevice __attribute__((swift_name("scentConnectedDevice")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreFlow> scentDataFlow __attribute__((swift_name("scentDataFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> scentDisconnectedEvent __attribute__((swift_name("scentDisconnectedEvent")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> scentScannedDevices __attribute__((swift_name("scentScannedDevices")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)scentManager __attribute__((swift_name("init()")));
- (void)connectAddress:(NSString *)address __attribute__((swift_name("connect(address:)")));
- (void)disconnect __attribute__((swift_name("disconnect()")));
- (BOOL)readActivePump __attribute__((swift_name("readActivePump()")));
- (BOOL)readAllStatus __attribute__((swift_name("readAllStatus()")));
- (BOOL)readBluetoothInfo __attribute__((swift_name("readBluetoothInfo()")));
- (BOOL)readDeviceInfo __attribute__((swift_name("readDeviceInfo()")));
- (BOOL)readEssentialOilVolume __attribute__((swift_name("readEssentialOilVolume()")));
- (BOOL)readFanLightStatus __attribute__((swift_name("readFanLightStatus()")));
- (BOOL)readHostTime __attribute__((swift_name("readHostTime()")));
- (BOOL)readMacAddress __attribute__((swift_name("readMacAddress()")));
- (BOOL)readPowerState __attribute__((swift_name("readPowerState()")));
- (BOOL)readWorkFrequenciesWeekDay:(int32_t)weekDay __attribute__((swift_name("readWorkFrequencies(weekDay:)")));
- (BOOL)readWorkStatus __attribute__((swift_name("readWorkStatus()")));
- (BOOL)readWorkTimeSegmentsWeekDay:(int32_t)weekDay __attribute__((swift_name("readWorkTimeSegments(weekDay:)")));
- (BOOL)restoreFactorySettings __attribute__((swift_name("restoreFactorySettings()")));
- (void)startScanTimeoutMillis:(int64_t)timeoutMillis isContinuous:(BOOL)isContinuous __attribute__((swift_name("startScan(timeoutMillis:isContinuous:)")));
- (void)stopScan __attribute__((swift_name("stopScan()")));
- (BOOL)writeActivePumpPumpIndex:(int32_t)pumpIndex __attribute__((swift_name("writeActivePump(pumpIndex:)")));
- (BOOL)writeBluetoothNamePassword:(NSString *)password name:(NSString *)name __attribute__((swift_name("writeBluetoothName(password:name:)")));
- (BOOL)writeCommandCommand:(Zkbrain_parserKotlinByteArray *)command __attribute__((swift_name("writeCommand(command:)")));
- (BOOL)writeFanLightStatusFanEnabled:(BOOL)fanEnabled lightEnabled:(BOOL)lightEnabled __attribute__((swift_name("writeFanLightStatus(fanEnabled:lightEnabled:)")));
- (BOOL)writeHostTimeYear:(int32_t)year month:(int32_t)month day:(int32_t)day hour:(int32_t)hour minute:(int32_t)minute second:(int32_t)second dayOfWeek:(int32_t)dayOfWeek __attribute__((swift_name("writeHostTime(year:month:day:hour:minute:second:dayOfWeek:)")));
- (BOOL)writePowerStateIsPowerOn:(BOOL)isPowerOn __attribute__((swift_name("writePowerState(isPowerOn:)")));
- (BOOL)writeWeighScaleOpOpType:(int32_t)opType __attribute__((swift_name("writeWeighScaleOp(opType:)")));
- (BOOL)writeWifiCredentialsSsid:(NSString *)ssid password:(NSString *)password __attribute__((swift_name("writeWifiCredentials(ssid:password:)")));
- (BOOL)writeWorkFrequenciesWeekMask:(int32_t)weekMask frequencies:(NSArray<Zkbrain_parserScentFrequencySegment *> *)frequencies __attribute__((swift_name("writeWorkFrequencies(weekMask:frequencies:)")));
- (BOOL)writeWorkTimeSegmentsWeekMask:(int32_t)weekMask segments:(NSArray<Zkbrain_parserScentTimeSegment *> *)segments __attribute__((swift_name("writeWorkTimeSegments(weekMask:segments:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentPacketBuilder")))
@interface Zkbrain_parserScentPacketBuilder : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserScentPacketBuilder *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)scentPacketBuilder __attribute__((swift_name("init()")));
- (Zkbrain_parserKotlinByteArray *)buildReadActivePump __attribute__((swift_name("buildReadActivePump()")));
- (Zkbrain_parserKotlinByteArray *)buildReadAllStatus __attribute__((swift_name("buildReadAllStatus()")));
- (Zkbrain_parserKotlinByteArray *)buildReadBluetoothInfo __attribute__((swift_name("buildReadBluetoothInfo()")));
- (Zkbrain_parserKotlinByteArray *)buildReadDeviceInfo __attribute__((swift_name("buildReadDeviceInfo()")));
- (Zkbrain_parserKotlinByteArray *)buildReadEssentialOilVolume __attribute__((swift_name("buildReadEssentialOilVolume()")));
- (Zkbrain_parserKotlinByteArray *)buildReadFanLightStatus __attribute__((swift_name("buildReadFanLightStatus()")));
- (Zkbrain_parserKotlinByteArray *)buildReadHostTime __attribute__((swift_name("buildReadHostTime()")));
- (Zkbrain_parserKotlinByteArray *)buildReadMacAddress __attribute__((swift_name("buildReadMacAddress()")));
- (Zkbrain_parserKotlinByteArray *)buildReadPowerState __attribute__((swift_name("buildReadPowerState()")));
- (Zkbrain_parserKotlinByteArray *)buildReadWorkFrequenciesWeekDay:(int32_t)weekDay __attribute__((swift_name("buildReadWorkFrequencies(weekDay:)")));
- (Zkbrain_parserKotlinByteArray *)buildReadWorkStatus __attribute__((swift_name("buildReadWorkStatus()")));
- (Zkbrain_parserKotlinByteArray *)buildReadWorkTimeSegmentsWeekDay:(int32_t)weekDay __attribute__((swift_name("buildReadWorkTimeSegments(weekDay:)")));
- (Zkbrain_parserKotlinByteArray *)buildRestoreFactorySettings __attribute__((swift_name("buildRestoreFactorySettings()")));
- (Zkbrain_parserKotlinByteArray *)buildWriteActivePumpPumpIndex:(int32_t)pumpIndex __attribute__((swift_name("buildWriteActivePump(pumpIndex:)")));
- (Zkbrain_parserKotlinByteArray *)buildWriteBluetoothNamePassword:(NSString *)password deviceName:(NSString *)deviceName __attribute__((swift_name("buildWriteBluetoothName(password:deviceName:)")));
- (Zkbrain_parserKotlinByteArray *)buildWriteFanLightStatusFanEnabled:(BOOL)fanEnabled lightEnabled:(BOOL)lightEnabled __attribute__((swift_name("buildWriteFanLightStatus(fanEnabled:lightEnabled:)")));
- (Zkbrain_parserKotlinByteArray *)buildWriteHostTimeYear:(int32_t)year month:(int32_t)month day:(int32_t)day hour:(int32_t)hour minute:(int32_t)minute second:(int32_t)second dayOfWeek:(int32_t)dayOfWeek __attribute__((swift_name("buildWriteHostTime(year:month:day:hour:minute:second:dayOfWeek:)")));
- (Zkbrain_parserKotlinByteArray *)buildWritePowerStateIsPowerOn:(BOOL)isPowerOn __attribute__((swift_name("buildWritePowerState(isPowerOn:)")));
- (Zkbrain_parserKotlinByteArray *)buildWriteWeighScaleOpOpType:(int32_t)opType __attribute__((swift_name("buildWriteWeighScaleOp(opType:)")));
- (Zkbrain_parserKotlinByteArray *)buildWriteWifiCredentialsSsid:(NSString *)ssid password:(NSString *)password __attribute__((swift_name("buildWriteWifiCredentials(ssid:password:)")));
- (Zkbrain_parserKotlinByteArray *)buildWriteWorkFrequenciesWeekMask:(int32_t)weekMask frequencies:(NSArray<Zkbrain_parserScentFrequencySegment *> *)frequencies __attribute__((swift_name("buildWriteWorkFrequencies(weekMask:frequencies:)")));
- (Zkbrain_parserKotlinByteArray *)buildWriteWorkTimeSegmentsWeekMask:(int32_t)weekMask segments:(NSArray<Zkbrain_parserScentTimeSegment *> *)segments __attribute__((swift_name("buildWriteWorkTimeSegments(weekMask:segments:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentPacketParser")))
@interface Zkbrain_parserScentPacketParser : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserScentPacketParser *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)scentPacketParser __attribute__((swift_name("init()")));

/**
 * 🌟 第一道工序：根据 STX/ETX 的包切片器
 */
- (NSArray<Zkbrain_parserScentData *> *)preProcessRawBytes:(Zkbrain_parserKotlinByteArray *)rawBytes __attribute__((swift_name("preProcess(rawBytes:)")));
@end


/** 8. 开关机信息 (0x08) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentPowerState")))
@interface Zkbrain_parserScentPowerState : Zkbrain_parserScentData
@property (readonly) BOOL isPowerOn __attribute__((swift_name("isPowerOn")));
- (instancetype)initWithIsPowerOn:(BOOL)isPowerOn __attribute__((swift_name("init(isPowerOn:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentPowerState *)doCopyIsPowerOn:(BOOL)isPowerOn __attribute__((swift_name("doCopy(isPowerOn:)")));

/** 8. 开关机信息 (0x08) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 8. 开关机信息 (0x08) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 8. 开关机信息 (0x08) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 14. 运行统计数据 (0x30) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentStatistics")))
@interface Zkbrain_parserScentStatistics : Zkbrain_parserScentData
@property (readonly) int64_t oilConsumedGrams __attribute__((swift_name("oilConsumedGrams")));
@property (readonly) int64_t powerOnCount __attribute__((swift_name("powerOnCount")));
@property (readonly) int64_t pumpWorkTimeMin __attribute__((swift_name("pumpWorkTimeMin")));
@property (readonly) int64_t runTimeMin __attribute__((swift_name("runTimeMin")));
- (instancetype)initWithPowerOnCount:(int64_t)powerOnCount runTimeMin:(int64_t)runTimeMin pumpWorkTimeMin:(int64_t)pumpWorkTimeMin oilConsumedGrams:(int64_t)oilConsumedGrams __attribute__((swift_name("init(powerOnCount:runTimeMin:pumpWorkTimeMin:oilConsumedGrams:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentStatistics *)doCopyPowerOnCount:(int64_t)powerOnCount runTimeMin:(int64_t)runTimeMin pumpWorkTimeMin:(int64_t)pumpWorkTimeMin oilConsumedGrams:(int64_t)oilConsumedGrams __attribute__((swift_name("doCopy(powerOnCount:runTimeMin:pumpWorkTimeMin:oilConsumedGrams:)")));

/** 14. 运行统计数据 (0x30) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 14. 运行统计数据 (0x30) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 14. 运行统计数据 (0x30) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 工作时间段子项 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentTimeSegment")))
@interface Zkbrain_parserScentTimeSegment : Zkbrain_parserBase
@property (readonly) int32_t endHour __attribute__((swift_name("endHour")));
@property (readonly) int32_t endMin __attribute__((swift_name("endMin")));
@property (readonly) BOOL isEnabled __attribute__((swift_name("isEnabled")));
@property (readonly) int32_t pumpIndex __attribute__((swift_name("pumpIndex")));
@property (readonly) int32_t startHour __attribute__((swift_name("startHour")));
@property (readonly) int32_t startMin __attribute__((swift_name("startMin")));
- (instancetype)initWithStartHour:(int32_t)startHour startMin:(int32_t)startMin endHour:(int32_t)endHour endMin:(int32_t)endMin pumpIndex:(int32_t)pumpIndex isEnabled:(BOOL)isEnabled __attribute__((swift_name("init(startHour:startMin:endHour:endMin:pumpIndex:isEnabled:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentTimeSegment *)doCopyStartHour:(int32_t)startHour startMin:(int32_t)startMin endHour:(int32_t)endHour endMin:(int32_t)endMin pumpIndex:(int32_t)pumpIndex isEnabled:(BOOL)isEnabled __attribute__((swift_name("doCopy(startHour:startMin:endHour:endMin:pumpIndex:isEnabled:)")));

/** 工作时间段子项 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 工作时间段子项 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 工作时间段子项 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 17. 未解析/兜底数据 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentUnknownData")))
@interface Zkbrain_parserScentUnknownData : Zkbrain_parserScentData
@property (readonly) int32_t commandId __attribute__((swift_name("commandId")));
@property (readonly) unichar commandType __attribute__((swift_name("commandType")));
@property (readonly) Zkbrain_parserKotlinByteArray *rawPayload __attribute__((swift_name("rawPayload")));
- (instancetype)initWithCommandType:(unichar)commandType commandId:(int32_t)commandId rawPayload:(Zkbrain_parserKotlinByteArray *)rawPayload __attribute__((swift_name("init(commandType:commandId:rawPayload:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentUnknownData *)doCopyCommandType:(unichar)commandType commandId:(int32_t)commandId rawPayload:(Zkbrain_parserKotlinByteArray *)rawPayload __attribute__((swift_name("doCopy(commandType:commandId:rawPayload:)")));

/** 17. 未解析/兜底数据 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 17. 未解析/兜底数据 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 17. 未解析/兜底数据 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 13. WIFI连接状态 (0x0B 上传) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentWifiState")))
@interface Zkbrain_parserScentWifiState : Zkbrain_parserScentData
@property (readonly) int32_t wifiState __attribute__((swift_name("wifiState")));
- (instancetype)initWithWifiState:(int32_t)wifiState __attribute__((swift_name("init(wifiState:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentWifiState *)doCopyWifiState:(int32_t)wifiState __attribute__((swift_name("doCopy(wifiState:)")));

/** 13. WIFI连接状态 (0x0B 上传) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 13. WIFI连接状态 (0x0B 上传) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 13. WIFI连接状态 (0x0B 上传) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 6. 工作频率列表 (0x06) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentWorkFrequencies")))
@interface Zkbrain_parserScentWorkFrequencies : Zkbrain_parserScentData
@property (readonly) NSArray<Zkbrain_parserScentFrequencySegment *> *frequencies __attribute__((swift_name("frequencies")));
@property (readonly) int32_t weekDay __attribute__((swift_name("weekDay")));
- (instancetype)initWithWeekDay:(int32_t)weekDay frequencies:(NSArray<Zkbrain_parserScentFrequencySegment *> *)frequencies __attribute__((swift_name("init(weekDay:frequencies:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentWorkFrequencies *)doCopyWeekDay:(int32_t)weekDay frequencies:(NSArray<Zkbrain_parserScentFrequencySegment *> *)frequencies __attribute__((swift_name("doCopy(weekDay:frequencies:)")));

/** 6. 工作频率列表 (0x06) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 6. 工作频率列表 (0x06) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 6. 工作频率列表 (0x06) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 9. 当前工作状态信息 (0x09) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentWorkStatus")))
@interface Zkbrain_parserScentWorkStatus : Zkbrain_parserScentData
@property (readonly) int32_t activePump __attribute__((swift_name("activePump")));
@property (readonly) int32_t batteryPercentage __attribute__((swift_name("batteryPercentage")));
@property (readonly) int32_t endHour __attribute__((swift_name("endHour")));
@property (readonly) int32_t endMin __attribute__((swift_name("endMin")));
@property (readonly) int32_t pauseRemainingSec __attribute__((swift_name("pauseRemainingSec")));
@property (readonly) int32_t startHour __attribute__((swift_name("startHour")));
@property (readonly) int32_t startMin __attribute__((swift_name("startMin")));
@property (readonly) int32_t workRemainingSec __attribute__((swift_name("workRemainingSec")));
@property (readonly) int32_t workState __attribute__((swift_name("workState")));
- (instancetype)initWithWorkState:(int32_t)workState workRemainingSec:(int32_t)workRemainingSec pauseRemainingSec:(int32_t)pauseRemainingSec startHour:(int32_t)startHour startMin:(int32_t)startMin endHour:(int32_t)endHour endMin:(int32_t)endMin activePump:(int32_t)activePump batteryPercentage:(int32_t)batteryPercentage __attribute__((swift_name("init(workState:workRemainingSec:pauseRemainingSec:startHour:startMin:endHour:endMin:activePump:batteryPercentage:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentWorkStatus *)doCopyWorkState:(int32_t)workState workRemainingSec:(int32_t)workRemainingSec pauseRemainingSec:(int32_t)pauseRemainingSec startHour:(int32_t)startHour startMin:(int32_t)startMin endHour:(int32_t)endHour endMin:(int32_t)endMin activePump:(int32_t)activePump batteryPercentage:(int32_t)batteryPercentage __attribute__((swift_name("doCopy(workState:workRemainingSec:pauseRemainingSec:startHour:startMin:endHour:endMin:activePump:batteryPercentage:)")));

/** 9. 当前工作状态信息 (0x09) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 9. 当前工作状态信息 (0x09) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 9. 当前工作状态信息 (0x09) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 5. 工作时间段列表 (0x05) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ScentWorkTimeSegments")))
@interface Zkbrain_parserScentWorkTimeSegments : Zkbrain_parserScentData
@property (readonly) NSArray<Zkbrain_parserScentTimeSegment *> *segments __attribute__((swift_name("segments")));
@property (readonly) int32_t weekDay __attribute__((swift_name("weekDay")));
- (instancetype)initWithWeekDay:(int32_t)weekDay segments:(NSArray<Zkbrain_parserScentTimeSegment *> *)segments __attribute__((swift_name("init(weekDay:segments:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserScentWorkTimeSegments *)doCopyWeekDay:(int32_t)weekDay segments:(NSArray<Zkbrain_parserScentTimeSegment *> *)segments __attribute__((swift_name("doCopy(weekDay:segments:)")));

/** 5. 工作时间段列表 (0x05) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 5. 工作时间段列表 (0x05) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 5. 工作时间段列表 (0x05) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 🌟 多通道科研级全脑矩阵 (用于多导联全脑地形图 Topomap、ICA、全脑功率谱)
 * 当不同串口存在 256Hz / 512Hz 混速时，矩阵会自动插值重采样对齐为统一样本矩阵
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MultiLeadBatchMatrix")))
@interface Zkbrain_parserMultiLeadBatchMatrix : Zkbrain_parserBase
@property (readonly) int32_t channelCount __attribute__((swift_name("channelCount")));
@property (readonly) Zkbrain_parserKotlinArray<Zkbrain_parserKotlinShortArray *> *matrix __attribute__((swift_name("matrix")));
@property (readonly) int32_t sampleRate __attribute__((swift_name("sampleRate")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp sampleRate:(int32_t)sampleRate channelCount:(int32_t)channelCount matrix:(Zkbrain_parserKotlinArray<Zkbrain_parserKotlinShortArray *> *)matrix __attribute__((swift_name("init(timestamp:sampleRate:channelCount:matrix:)"))) __attribute__((objc_designated_initializer));
@end


/**
 * 🌟 多通道瞬时同步采样帧 (用于多导联脑电波形毫秒级同屏绘制)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("MultiLeadRawFrame")))
@interface Zkbrain_parserMultiLeadRawFrame : Zkbrain_parserBase
@property (readonly) Zkbrain_parserKotlinShortArray *channelValues __attribute__((swift_name("channelValues")));
@property (readonly) int64_t frameIndex __attribute__((swift_name("frameIndex")));
@property (readonly) int32_t sampleRate __attribute__((swift_name("sampleRate")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithFrameIndex:(int64_t)frameIndex timestamp:(int64_t)timestamp sampleRate:(int32_t)sampleRate channelValues:(Zkbrain_parserKotlinShortArray *)channelValues __attribute__((swift_name("init(frameIndex:timestamp:sampleRate:channelValues:)"))) __attribute__((objc_designated_initializer));
@end


/**
 * 🌟 单串口算法整包数据 (按 1 秒窗口蓄满发射，直接用于 1 秒 FFT 频谱分析)
 * 例如 256Hz 下 samples 长度为 256，512Hz 下长度为 512
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SerialBatchPacket")))
@interface Zkbrain_parserSerialBatchPacket : Zkbrain_parserBase
@property (readonly) int32_t channelIndex __attribute__((swift_name("channelIndex")));
@property (readonly) NSString *portId __attribute__((swift_name("portId")));
@property (readonly) int32_t sampleRate __attribute__((swift_name("sampleRate")));
@property (readonly) Zkbrain_parserKotlinShortArray *samples __attribute__((swift_name("samples")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithPortId:(NSString *)portId channelIndex:(int32_t)channelIndex sampleRate:(int32_t)sampleRate samples:(Zkbrain_parserKotlinShortArray *)samples timestamp:(int64_t)timestamp __attribute__((swift_name("init(portId:channelIndex:sampleRate:samples:timestamp:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserSerialBatchPacket *)doCopyPortId:(NSString *)portId channelIndex:(int32_t)channelIndex sampleRate:(int32_t)sampleRate samples:(Zkbrain_parserKotlinShortArray *)samples timestamp:(int64_t)timestamp __attribute__((swift_name("doCopy(portId:channelIndex:sampleRate:samples:timestamp:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 🌟 单串口算法整包数据 (按 1 秒窗口蓄满发射，直接用于 1 秒 FFT 频谱分析)
 * 例如 256Hz 下 samples 长度为 256，512Hz 下长度为 512
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 🌟 串口实时单点采样实体 (支持 128Hz / 256Hz / 512Hz / 1000Hz 等任意采样率)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("SerialRawSample")))
@interface Zkbrain_parserSerialRawSample : Zkbrain_parserBase
@property (readonly) int32_t channelIndex __attribute__((swift_name("channelIndex")));
@property (readonly) NSString *portId __attribute__((swift_name("portId")));
@property (readonly) int32_t rawValue __attribute__((swift_name("rawValue")));
@property (readonly) int32_t sampleRate __attribute__((swift_name("sampleRate")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithPortId:(NSString *)portId channelIndex:(int32_t)channelIndex rawValue:(int32_t)rawValue sampleRate:(int32_t)sampleRate timestamp:(int64_t)timestamp __attribute__((swift_name("init(portId:channelIndex:rawValue:sampleRate:timestamp:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserSerialRawSample *)doCopyPortId:(NSString *)portId channelIndex:(int32_t)channelIndex rawValue:(int32_t)rawValue sampleRate:(int32_t)sampleRate timestamp:(int64_t)timestamp __attribute__((swift_name("doCopy(portId:channelIndex:rawValue:sampleRate:timestamp:)")));

/**
 * 🌟 串口实时单点采样实体 (支持 128Hz / 256Hz / 512Hz / 1000Hz 等任意采样率)
 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * 🌟 串口实时单点采样实体 (支持 128Hz / 256Hz / 512Hz / 1000Hz 等任意采样率)
 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * 🌟 串口实时单点采样实体 (支持 128Hz / 256Hz / 512Hz / 1000Hz 等任意采样率)
 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 🌟 ZKBrain 多串口/多导联高并发自适应解析引擎 (支持 256Hz/512Hz 混速自动侦测与重采样)
 *
 * 特性：
 * 1. 【全自动频率侦测】：内置滑动窗口频度统计，自动判断各串口是 256Hz 还是 512Hz，无需手动指定
 * 2. 【混速全脑对齐】：多串口混频时，低频通道自动线性插值升采样至 512Hz，确保全脑矩阵规整对齐
 * 3. 【多设备扩容】：支持 1 ~ 50+ 台设备高并发并发解析与端口隔离
 * 4. 【免授权直通】：已取消商业授权阻断限制，开箱即可解析多串口脑电数据
 * 5. 【自适应多协议】：各串口独立识别 ZKTeco 自研 (5A4B) 与 NeuroSky/TGAM (4E53) 协议
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainMultiSerialManager")))
@interface Zkbrain_parserZKBrainMultiSerialManager : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserZKBrainMultiSerialManagerCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> all512BatchFlow __attribute__((swift_name("all512BatchFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> allBatchFlow __attribute__((swift_name("allBatchFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> allBrainDataFlow __attribute__((swift_name("allBrainDataFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> allRawWaveFlow __attribute__((swift_name("allRawWaveFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> batch512MatrixFlow __attribute__((swift_name("batch512MatrixFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> batchMatrixFlow __attribute__((swift_name("batchMatrixFlow")));
@property int32_t defaultSampleRate __attribute__((swift_name("defaultSampleRate")));
@property (readonly) BOOL isAuthorized __attribute__((swift_name("isAuthorized")));
@property (readonly) int32_t maxChannels __attribute__((swift_name("maxChannels")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> syncFrameFlow __attribute__((swift_name("syncFrameFlow")));
- (instancetype)initWithScope:(id<Zkbrain_parserKotlinx_coroutines_coreCoroutineScope>)scope maxChannels:(int32_t)maxChannels defaultSampleRate:(int32_t)defaultSampleRate __attribute__((swift_name("init(scope:maxChannels:defaultSampleRate:)"))) __attribute__((objc_designated_initializer));
- (void)feedBytesPortId:(NSString *)portId bytes:(Zkbrain_parserKotlinByteArray *)bytes offset:(int32_t)offset length:(int32_t)length __attribute__((swift_name("feedBytes(portId:bytes:offset:length:)")));
- (void)feedChannelBytesChannelIndex:(int32_t)channelIndex bytes:(Zkbrain_parserKotlinByteArray *)bytes offset:(int32_t)offset length:(int32_t)length __attribute__((swift_name("feedChannelBytes(channelIndex:bytes:offset:length:)")));
- (void)feedStringPortId:(NSString *)portId text:(NSString *)text __attribute__((swift_name("feedString(portId:text:)")));
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)get512BatchFlowChannelIndex:(int32_t)channelIndex __attribute__((swift_name("get512BatchFlow(channelIndex:)")));
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)get512BatchFlowPortId:(NSString *)portId __attribute__((swift_name("get512BatchFlow(portId:)")));
- (int32_t)getActiveChannelCount __attribute__((swift_name("getActiveChannelCount()")));
- (NSArray<NSString *> *)getActivePorts __attribute__((swift_name("getActivePorts()")));
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)getBatchFlowChannelIndex:(int32_t)channelIndex __attribute__((swift_name("getBatchFlow(channelIndex:)")));
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)getBatchFlowPortId:(NSString *)portId __attribute__((swift_name("getBatchFlow(portId:)")));
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)getBrainDataFlowPortId:(NSString *)portId __attribute__((swift_name("getBrainDataFlow(portId:)")));
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)getRawWaveFlowChannelIndex:(int32_t)channelIndex __attribute__((swift_name("getRawWaveFlow(channelIndex:)")));
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)getRawWaveFlowPortId:(NSString *)portId __attribute__((swift_name("getRawWaveFlow(portId:)")));
- (int32_t)getSampleRatePortId:(NSString *)portId __attribute__((swift_name("getSampleRate(portId:)")));

/** 验证特定功能权限 */
- (BOOL)isFeatureSupportedFeatureName:(NSString *)featureName __attribute__((swift_name("isFeatureSupported(featureName:)")));
- (void)resetPortId:(NSString * _Nullable)portId __attribute__((swift_name("reset(portId:)")));
- (void)setChannelSampleRateChannelIndex:(int32_t)channelIndex sampleRate:(int32_t)sampleRate __attribute__((swift_name("setChannelSampleRate(channelIndex:sampleRate:)")));

/** 手动固定指定串口采样率 (如需覆盖自动侦测) */
- (void)setChannelSampleRatePortId:(NSString *)portId sampleRate:(int32_t)sampleRate __attribute__((swift_name("setChannelSampleRate(portId:sampleRate:)")));

/** 全局批量切换基准采样率 (如从 512Hz 切换为 256Hz) */
- (void)setGlobalSampleRateSampleRate:(int32_t)sampleRate __attribute__((swift_name("setGlobalSampleRate(sampleRate:)")));

/** 检查当前 SDK 是否已获得商业授权 */
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainMultiSerialManager.Companion")))
@interface Zkbrain_parserZKBrainMultiSerialManagerCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainMultiSerialManagerCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) NSString *FEATURE_MULTI_CHANNEL __attribute__((swift_name("FEATURE_MULTI_CHANNEL")));
@property (readonly) NSString *FEATURE_RAW_EEG __attribute__((swift_name("FEATURE_RAW_EEG")));
@property (readonly) NSString *FEATURE_SERIAL_BCI __attribute__((swift_name("FEATURE_SERIAL_BCI")));
@property (readonly) int32_t RATE_128HZ __attribute__((swift_name("RATE_128HZ")));
@property (readonly) int32_t RATE_256HZ __attribute__((swift_name("RATE_256HZ")));
@property (readonly) int32_t RATE_512HZ __attribute__((swift_name("RATE_512HZ")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
@end


/**
 * 🌟 串口/ESP32 事件模型
 */
__attribute__((swift_name("ZKBrainSerialEvent")))
@interface Zkbrain_parserZKBrainSerialEvent : Zkbrain_parserBase
@end


/** ESP32 成功连接上脑电设备 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainSerialEvent.DeviceConnected")))
@interface Zkbrain_parserZKBrainSerialEventDeviceConnected : Zkbrain_parserZKBrainSerialEvent
@property (readonly) NSString *mac __attribute__((swift_name("mac")));
- (instancetype)initWithMac:(NSString *)mac __attribute__((swift_name("init(mac:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainSerialEventDeviceConnected *)doCopyMac:(NSString *)mac __attribute__((swift_name("doCopy(mac:)")));

/** ESP32 成功连接上脑电设备 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** ESP32 成功连接上脑电设备 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** ESP32 成功连接上脑电设备 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 脑电设备物理断开连接 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainSerialEvent.DeviceDisconnected")))
@interface Zkbrain_parserZKBrainSerialEventDeviceDisconnected : Zkbrain_parserZKBrainSerialEvent
@property (readonly) NSString *mac __attribute__((swift_name("mac")));
- (instancetype)initWithMac:(NSString *)mac __attribute__((swift_name("init(mac:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainSerialEventDeviceDisconnected *)doCopyMac:(NSString *)mac __attribute__((swift_name("doCopy(mac:)")));

/** 脑电设备物理断开连接 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 脑电设备物理断开连接 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 脑电设备物理断开连接 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 扫描发现脑电设备 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainSerialEvent.DeviceDiscovered")))
@interface Zkbrain_parserZKBrainSerialEventDeviceDiscovered : Zkbrain_parserZKBrainSerialEvent
@property (readonly) NSString *mac __attribute__((swift_name("mac")));
@property (readonly) NSString *name __attribute__((swift_name("name")));
@property (readonly) int32_t rssi __attribute__((swift_name("rssi")));
- (instancetype)initWithMac:(NSString *)mac name:(NSString *)name rssi:(int32_t)rssi __attribute__((swift_name("init(mac:name:rssi:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainSerialEventDeviceDiscovered *)doCopyMac:(NSString *)mac name:(NSString *)name rssi:(int32_t)rssi __attribute__((swift_name("doCopy(mac:name:rssi:)")));

/** 扫描发现脑电设备 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 扫描发现脑电设备 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 扫描发现脑电设备 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 错误通知 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainSerialEvent.Error")))
@interface Zkbrain_parserZKBrainSerialEventError : Zkbrain_parserZKBrainSerialEvent
@property (readonly) NSString *message __attribute__((swift_name("message")));
- (instancetype)initWithMessage:(NSString *)message __attribute__((swift_name("init(message:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainSerialEventError *)doCopyMessage:(NSString *)message __attribute__((swift_name("doCopy(message:)")));

/** 错误通知 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 错误通知 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 错误通知 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 透传的原始 HEX 数据行 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainSerialEvent.RawHexLine")))
@interface Zkbrain_parserZKBrainSerialEventRawHexLine : Zkbrain_parserZKBrainSerialEvent
@property (readonly) NSString *hex __attribute__((swift_name("hex")));
@property (readonly) NSString *mac __attribute__((swift_name("mac")));
- (instancetype)initWithMac:(NSString *)mac hex:(NSString *)hex __attribute__((swift_name("init(mac:hex:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainSerialEventRawHexLine *)doCopyMac:(NSString *)mac hex:(NSString *)hex __attribute__((swift_name("doCopy(mac:hex:)")));

/** 透传的原始 HEX 数据行 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 透传的原始 HEX 数据行 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 透传的原始 HEX 数据行 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 状态通知 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainSerialEvent.Status")))
@interface Zkbrain_parserZKBrainSerialEventStatus : Zkbrain_parserZKBrainSerialEvent
@property (readonly) NSString *message __attribute__((swift_name("message")));
- (instancetype)initWithMessage:(NSString *)message __attribute__((swift_name("init(message:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKBrainSerialEventStatus *)doCopyMessage:(NSString *)message __attribute__((swift_name("doCopy(message:)")));

/** 状态通知 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 状态通知 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 状态通知 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 🌟 ZKBrain 跨平台串口数据解析引擎
 *
 * 核心功能：
 * 1. 【防粘包与断包】内置高性能字符行缓冲区，自动拼接跨串口缓冲区碎片包
 * 2. 【多设备支持】自动识别 "D:MAC:HEXPAYLOAD" 格式，动态建立对应 MAC 的底层 Native/C++ 解析引擎
 * 3. 【多协议自适应】自动兼容标准 ThinkGear (0xAA 0xAA)、Nordic NUS、XMW 20字节协议
 * 4. 【CSV 兼容】自动解析 ESP32 输出的 "R,MAC,raw" 与 "E,MAC,sig,att,med" 格式
 * 5. 【标准 Flow 暴露】向上游 UI / 算法层提供标准的 Kotlin SharedFlow 流
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainSerialParser")))
@interface Zkbrain_parserZKBrainSerialParser : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserZKBrainSerialParserCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> brainDataFlow __attribute__((swift_name("brainDataFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> eventFlow __attribute__((swift_name("eventFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> gravityFlow __attribute__((swift_name("gravityFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> multiDeviceBrainDataFlow __attribute__((swift_name("multiDeviceBrainDataFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> multiDeviceRawWaveFlow __attribute__((swift_name("multiDeviceRawWaveFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> quaternionFlow __attribute__((swift_name("quaternionFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> rawWaveFlow __attribute__((swift_name("rawWaveFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> rrIntervalFlow __attribute__((swift_name("rrIntervalFlow")));
- (instancetype)initWithScope:(id<Zkbrain_parserKotlinx_coroutines_coreCoroutineScope>)scope __attribute__((swift_name("init(scope:)"))) __attribute__((objc_designated_initializer));

/**
 * 喂入串口收到的原始字节流 (ByteArray)
 * @param bytes 串口接收到的缓冲区
 * @param offset 偏移量，默认为 0
 * @param length 数据长度，默认为 bytes.size
 */
- (void)feedBytesBytes:(Zkbrain_parserKotlinByteArray *)bytes offset:(int32_t)offset length:(int32_t)length __attribute__((swift_name("feedBytes(bytes:offset:length:)")));

/**
 * 喂入单个已提取好的设备的原始二进制字节
 */
- (void)feedRawBinaryBytes:(Zkbrain_parserKotlinByteArray *)bytes mac:(NSString *)mac __attribute__((swift_name("feedRawBinary(bytes:mac:)")));

/**
 * 喂入文本字符串 (支持分包拼接与换行切分)
 */
- (void)feedStringText:(NSString *)text __attribute__((swift_name("feedString(text:)")));

/**
 * 释放所有资源
 */
- (void)release_ __attribute__((swift_name("release()")));

/**
 * 重置所有解析器与缓冲区
 */
- (void)reset __attribute__((swift_name("reset()")));

/** 脑电综合数据流 (8频段、注意力、冥想度、信号质量、电量、心率、体温等) */

/** 串口状态与事件流 (设备发现、连接/断开、错误通知) */

/** 重力/姿态传感器数据流 */

/** 多设备脑电数据分流通道 (Pair<MAC地址, MultiBrainEeg>) */

/** 多设备 512Hz 原始波形分流通道 (Pair<MAC地址, RawWave>) */

/** 四元数姿态旋转数据流 */

/** 512Hz 原始脑电波形流 */

/** 心率 R-R 间期数据流 */
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainSerialParser.Companion")))
@interface Zkbrain_parserZKBrainSerialParserCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserZKBrainSerialParserCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * 跨平台纯 Kotlin HEX 解码
 */
- (Zkbrain_parserKotlinByteArray *)hexToBytesHex:(NSString *)hex __attribute__((swift_name("hexToBytes(hex:)")));
@end

__attribute__((swift_name("WatchData")))
@interface Zkbrain_parserWatchData : Zkbrain_parserBase
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
@end


/** 8. 血压测量数据 (0x28) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchBloodPressureData")))
@interface Zkbrain_parserWatchBloodPressureData : Zkbrain_parserWatchData
@property (readonly) int32_t diastolic __attribute__((swift_name("diastolic")));
@property (readonly) int32_t systolic __attribute__((swift_name("systolic")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp systolic:(int32_t)systolic diastolic:(int32_t)diastolic __attribute__((swift_name("init(timestamp:systolic:diastolic:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchBloodPressureData *)doCopyTimestamp:(int64_t)timestamp systolic:(int32_t)systolic diastolic:(int32_t)diastolic __attribute__((swift_name("doCopy(timestamp:systolic:diastolic:)")));

/** 8. 血压测量数据 (0x28) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 8. 血压测量数据 (0x28) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 8. 血压测量数据 (0x28) */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchConnectionState")))
@interface Zkbrain_parserWatchConnectionState : Zkbrain_parserKotlinEnum<Zkbrain_parserWatchConnectionState *>
@property (class, readonly) Zkbrain_parserWatchConnectionState *disconnected __attribute__((swift_name("disconnected")));
@property (class, readonly) Zkbrain_parserWatchConnectionState *scanning __attribute__((swift_name("scanning")));
@property (class, readonly) Zkbrain_parserWatchConnectionState *scannstop __attribute__((swift_name("scannstop")));
@property (class, readonly) Zkbrain_parserWatchConnectionState *connecting __attribute__((swift_name("connecting")));
@property (class, readonly) Zkbrain_parserWatchConnectionState *connected __attribute__((swift_name("connected")));
@property (class, readonly) Zkbrain_parserWatchConnectionState *discoveringServices __attribute__((swift_name("discoveringServices")));
@property (class, readonly) Zkbrain_parserWatchConnectionState *ready __attribute__((swift_name("ready")));
@property (class, readonly) Zkbrain_parserWatchConnectionState *error __attribute__((swift_name("error")));
@property (class, readonly) NSArray<Zkbrain_parserWatchConnectionState *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserWatchConnectionState *> *)values __attribute__((swift_name("values()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchDataLogger")))
@interface Zkbrain_parserWatchDataLogger : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserWatchDataLogger *shared __attribute__((swift_name("shared")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> isLoggingEnabled __attribute__((swift_name("isLoggingEnabled")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)watchDataLogger __attribute__((swift_name("init()")));

/**
 * 获取已有记录的所有日期目录名
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getAvailableDatesWithCompletionHandler:(void (^)(NSArray<NSString *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getAvailableDates(completionHandler:)")));

/**
 * 获取某一日期下所有的记录文件类型
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getAvailableTypesForDateDate:(NSString *)date completionHandler:(void (^)(NSArray<NSString *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getAvailableTypesForDate(date:completionHandler:)")));

/**
 * 获取文件绝对路径（用于导出）
 */
- (NSString *)getFilePathDate:(NSString *)date type:(NSString *)type __attribute__((swift_name("getFilePath(date:type:)")));

/**
 * 读取指定日期和类型的记录内容
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readDataDate:(NSString *)date type:(NSString *)type completionHandler:(void (^)(NSString * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("readData(date:type:completionHandler:)")));
- (void)setLoggingEnabledEnabled:(BOOL)enabled __attribute__((swift_name("setLoggingEnabled(enabled:)")));
@end


/** 15. 设备信息 (0x32) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchDeviceInfo")))
@interface Zkbrain_parserWatchDeviceInfo : Zkbrain_parserWatchData
@property (readonly) NSString *bluetoothAddress __attribute__((swift_name("bluetoothAddress")));
@property (readonly) Zkbrain_parserKotlinByteArray *features __attribute__((swift_name("features")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp features:(Zkbrain_parserKotlinByteArray *)features bluetoothAddress:(NSString *)bluetoothAddress __attribute__((swift_name("init(timestamp:features:bluetoothAddress:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchDeviceInfo *)doCopyTimestamp:(int64_t)timestamp features:(Zkbrain_parserKotlinByteArray *)features bluetoothAddress:(NSString *)bluetoothAddress __attribute__((swift_name("doCopy(timestamp:features:bluetoothAddress:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 15. 设备信息 (0x32) */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchDisconnectEvent")))
@interface Zkbrain_parserWatchDisconnectEvent : Zkbrain_parserBase
@property (readonly) Zkbrain_parserZKBrainDevice *device __attribute__((swift_name("device")));
@property (readonly) Zkbrain_parserWatchDisconnectReason *reason __attribute__((swift_name("reason")));
- (instancetype)initWithDevice:(Zkbrain_parserZKBrainDevice *)device reason:(Zkbrain_parserWatchDisconnectReason *)reason __attribute__((swift_name("init(device:reason:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchDisconnectEvent *)doCopyDevice:(Zkbrain_parserZKBrainDevice *)device reason:(Zkbrain_parserWatchDisconnectReason *)reason __attribute__((swift_name("doCopy(device:reason:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchDisconnectReason")))
@interface Zkbrain_parserWatchDisconnectReason : Zkbrain_parserKotlinEnum<Zkbrain_parserWatchDisconnectReason *>
@property (class, readonly) Zkbrain_parserWatchDisconnectReason *normal __attribute__((swift_name("normal")));
@property (class, readonly) Zkbrain_parserWatchDisconnectReason *linkLoss __attribute__((swift_name("linkLoss")));
@property (class, readonly) Zkbrain_parserWatchDisconnectReason *systemError __attribute__((swift_name("systemError")));
@property (class, readonly) NSArray<Zkbrain_parserWatchDisconnectReason *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserWatchDisconnectReason *> *)values __attribute__((swift_name("values()")));
@end


/** 18. ECG 心电测量数据 (0x61) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchEcgData")))
@interface Zkbrain_parserWatchEcgData : Zkbrain_parserWatchData
@property (readonly) NSArray<Zkbrain_parserInt *> *ecgPoints __attribute__((swift_name("ecgPoints")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp ecgPoints:(NSArray<Zkbrain_parserInt *> *)ecgPoints __attribute__((swift_name("init(timestamp:ecgPoints:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchEcgData *)doCopyTimestamp:(int64_t)timestamp ecgPoints:(NSArray<Zkbrain_parserInt *> *)ecgPoints __attribute__((swift_name("doCopy(timestamp:ecgPoints:)")));

/** 18. ECG 心电测量数据 (0x61) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 18. ECG 心电测量数据 (0x61) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 18. ECG 心电测量数据 (0x61) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 12. 疲劳、心情、压力指数数据 (0x87) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchFatigueData")))
@interface Zkbrain_parserWatchFatigueData : Zkbrain_parserWatchData
@property (readonly) int32_t fatigueIndex __attribute__((swift_name("fatigueIndex")));
@property (readonly) int32_t moodIndex __attribute__((swift_name("moodIndex")));
@property (readonly) int32_t stressIndex __attribute__((swift_name("stressIndex")));
@property (readonly) int32_t testMode __attribute__((swift_name("testMode")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp fatigueIndex:(int32_t)fatigueIndex moodIndex:(int32_t)moodIndex stressIndex:(int32_t)stressIndex testMode:(int32_t)testMode __attribute__((swift_name("init(timestamp:fatigueIndex:moodIndex:stressIndex:testMode:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchFatigueData *)doCopyTimestamp:(int64_t)timestamp fatigueIndex:(int32_t)fatigueIndex moodIndex:(int32_t)moodIndex stressIndex:(int32_t)stressIndex testMode:(int32_t)testMode __attribute__((swift_name("doCopy(timestamp:fatigueIndex:moodIndex:stressIndex:testMode:)")));

/** 12. 疲劳、心情、压力指数数据 (0x87) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 12. 疲劳、心情、压力指数数据 (0x87) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 12. 疲劳、心情、压力指数数据 (0x87) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 16. 固件版本号数据 (0x57) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchFirmwareVersion")))
@interface Zkbrain_parserWatchFirmwareVersion : Zkbrain_parserWatchData
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
@property (readonly) NSString *version __attribute__((swift_name("version")));
- (instancetype)initWithTimestamp:(int64_t)timestamp version:(NSString *)version __attribute__((swift_name("init(timestamp:version:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchFirmwareVersion *)doCopyTimestamp:(int64_t)timestamp version:(NSString *)version __attribute__((swift_name("doCopy(timestamp:version:)")));

/** 16. 固件版本号数据 (0x57) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 16. 固件版本号数据 (0x57) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 16. 固件版本号数据 (0x57) */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchGattProfile")))
@interface Zkbrain_parserWatchGattProfile : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserWatchGattProfile *shared __attribute__((swift_name("shared")));
@property (readonly) NSString *CHAR_CMD __attribute__((swift_name("CHAR_CMD")));
@property (readonly) NSString *CHAR_DATA __attribute__((swift_name("CHAR_DATA")));
@property (readonly) NSString *CHAR_FILE __attribute__((swift_name("CHAR_FILE")));
@property (readonly) NSString *CHAR_JIELI_NOTIFY __attribute__((swift_name("CHAR_JIELI_NOTIFY")));
@property (readonly) NSString *CHAR_JIELI_WRITE __attribute__((swift_name("CHAR_JIELI_WRITE")));
@property (readonly) NSString *CHAR_NOTIFY __attribute__((swift_name("CHAR_NOTIFY")));
@property (readonly) NSString *DESC_CCCD __attribute__((swift_name("DESC_CCCD")));
@property (readonly) NSString *SERVICE_FILE __attribute__((swift_name("SERVICE_FILE")));
@property (readonly) NSString *SERVICE_JIELI_OTA __attribute__((swift_name("SERVICE_JIELI_OTA")));
@property (readonly) NSString *SERVICE_UUID __attribute__((swift_name("SERVICE_UUID")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)watchGattProfile __attribute__((swift_name("init()")));
@end


/** 6. GPS 坐标点模型 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchGpsPoint")))
@interface Zkbrain_parserWatchGpsPoint : Zkbrain_parserBase
@property (readonly) double lat __attribute__((swift_name("lat")));
@property (readonly) double lon __attribute__((swift_name("lon")));
- (instancetype)initWithLon:(double)lon lat:(double)lat __attribute__((swift_name("init(lon:lat:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchGpsPoint *)doCopyLon:(double)lon lat:(double)lat __attribute__((swift_name("doCopy(lon:lat:)")));

/** 6. GPS 坐标点模型 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 6. GPS 坐标点模型 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 6. GPS 坐标点模型 */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 2. 心率测量数据 (0x02) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchHeartRateData")))
@interface Zkbrain_parserWatchHeartRateData : Zkbrain_parserWatchData
@property (readonly) int32_t heartRate __attribute__((swift_name("heartRate")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp heartRate:(int32_t)heartRate __attribute__((swift_name("init(timestamp:heartRate:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchHeartRateData *)doCopyTimestamp:(int64_t)timestamp heartRate:(int32_t)heartRate __attribute__((swift_name("doCopy(timestamp:heartRate:)")));

/** 2. 心率测量数据 (0x02) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 2. 心率测量数据 (0x02) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 2. 心率测量数据 (0x02) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 13. 历史数据传输状态通知 (0x8A) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchHistorySyncStatus")))
@interface Zkbrain_parserWatchHistorySyncStatus : Zkbrain_parserWatchData
@property (readonly) int32_t status __attribute__((swift_name("status")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp status:(int32_t)status __attribute__((swift_name("init(timestamp:status:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchHistorySyncStatus *)doCopyTimestamp:(int64_t)timestamp status:(int32_t)status __attribute__((swift_name("doCopy(timestamp:status:)")));

/** 13. 历史数据传输状态通知 (0x8A) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 13. 历史数据传输状态通知 (0x8A) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 13. 历史数据传输状态通知 (0x8A) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 22. HRV 监测数据 (0x8C) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchHrvData")))
@interface Zkbrain_parserWatchHrvData : Zkbrain_parserWatchData
@property (readonly) int32_t hrv __attribute__((swift_name("hrv")));
@property (readonly) int32_t prs __attribute__((swift_name("prs")));
@property (readonly) int32_t rmssd __attribute__((swift_name("rmssd")));
@property (readonly) int32_t sdnn __attribute__((swift_name("sdnn")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp hrv:(int32_t)hrv prs:(int32_t)prs sdnn:(int32_t)sdnn rmssd:(int32_t)rmssd __attribute__((swift_name("init(timestamp:hrv:prs:sdnn:rmssd:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchHrvData *)doCopyTimestamp:(int64_t)timestamp hrv:(int32_t)hrv prs:(int32_t)prs sdnn:(int32_t)sdnn rmssd:(int32_t)rmssd __attribute__((swift_name("doCopy(timestamp:hrv:prs:sdnn:rmssd:)")));

/** 22. HRV 监测数据 (0x8C) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 22. HRV 监测数据 (0x8C) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 22. HRV 监测数据 (0x8C) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * 🌟 杰理 iOS 蓝牙 OTA 升级管理器 (模拟器 Mock 空实现)
 *
 * 由于杰理官方提供的 SDK (JL_OTALib.framework) 仅包含 iOS 真机架构 (arm64 for iphoneos)，不包含模拟器切片。
 * 强制在模拟器目标中链接该库会导致 "Undefined symbol" 甚至 cinterop 模块找不到。
 *
 * 为了保证整个 KMP 项目能在模拟器下编译通过并在最终 Xcode 中顺利运行（比如测试其他 UI 页面），
 * 我们在此隔离出模拟器版本：它包含与真机完全一致的 API 签名，但内部不会调用任何真实的杰理 SDK 函数。
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchJieliOtaManager")))
@interface Zkbrain_parserWatchJieliOtaManager : Zkbrain_parserBase
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> progress __attribute__((swift_name("progress")));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (void)abort __attribute__((swift_name("abort()")));
- (void)registerBleEventCallbackCallback:(id)callback __attribute__((swift_name("registerBleEventCallback(callback:)")));
- (void)startJieliOtaMacAddress:(NSString *)macAddress firmwareBytes:(Zkbrain_parserKotlinByteArray *)firmwareBytes __attribute__((swift_name("startJieliOta(macAddress:firmwareBytes:)")));
- (BOOL)startJieliOtaFromLocalFileMacAddress:(NSString *)macAddress customFilePath:(NSString * _Nullable)customFilePath __attribute__((swift_name("startJieliOtaFromLocalFile(macAddress:customFilePath:)")));
- (void)unregisterBleEventCallbackCallback:(id)callback __attribute__((swift_name("unregisterBleEventCallback(callback:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchManager")))
@interface Zkbrain_parserWatchManager : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserWatchManager *shared __attribute__((swift_name("shared")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> connState __attribute__((swift_name("connState")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> connectedDevice __attribute__((swift_name("connectedDevice")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreSharedFlow> disconnectedEvent __attribute__((swift_name("disconnectedEvent")));
@property (readonly) BOOL isAndroidPlatform __attribute__((swift_name("isAndroidPlatform")));
@property (readonly) Zkbrain_parserWatchJieliOtaManager *otaManager __attribute__((swift_name("otaManager")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreFlow> parsedDataFlow __attribute__((swift_name("parsedDataFlow")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> scannedDevices __attribute__((swift_name("scannedDevices")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)watchManager __attribute__((swift_name("init()")));

/**
 * 配置久坐提醒
 */
- (BOOL)configSedentaryReminderIsOpen:(BOOL)isOpen startHour:(int32_t)startHour endHour:(int32_t)endHour intervalMin:(int32_t)intervalMin __attribute__((swift_name("configSedentaryReminder(isOpen:startHour:endHour:intervalMin:)")));
- (void)connectAddress:(NSString *)address __attribute__((swift_name("connect(address:)")));

/**
 * 设备控制：关机/重启/恢复出厂设置 (0x62)
 * @param action 0:关机, 1:重启, 2:恢复出厂设置
 */
- (BOOL)controlDeviceAction:(int32_t)action __attribute__((swift_name("controlDevice(action:)")));

/**
 * 音乐播放控制 (0x48)
 * @param action 0:暂停, 1:播放, 2:上一曲, 3:下一曲, 4:音量调节
 * @param volume 音量值 (仅在 action 为 4 时生效，范围 0-15)
 */
- (BOOL)controlMusicAction:(int32_t)action volume:(int32_t)volume __attribute__((swift_name("controlMusic(action:volume:)")));
- (void)disconnect __attribute__((swift_name("disconnect()")));
- (BOOL)findWatchIsStart:(BOOL)isStart __attribute__((swift_name("findWatch(isStart:)")));

/**
 * 查询运动数据未读状态 (0x6a)
 */
- (BOOL)querySportsUnreadType:(int32_t)type __attribute__((swift_name("querySportsUnread(type:)")));

/**
 * 请求基站定位 (0x64)
 */
- (BOOL)requestBaseStationLocate __attribute__((swift_name("requestBaseStationLocate()")));

/**
 * 主动请求电量刷新
 */
- (BOOL)requestBatteryLevel __attribute__((swift_name("requestBatteryLevel()")));

/**
 * 请求当前状态 (YOMO模块控制) (0x63)
 */
- (BOOL)requestCurrentStatus __attribute__((swift_name("requestCurrentStatus()")));

/**
 * 主动请求获取固件版本号 (0x57)
 */
- (BOOL)requestFirmwareVersion __attribute__((swift_name("requestFirmwareVersion()")));

/**
 * 下发 0x8D RRI 测量/查询请求指令
 */
- (BOOL)requestRri __attribute__((swift_name("requestRri()")));

/**
 * 请求同步运动数据 (0x59)
 */
- (BOOL)requestSportsData __attribute__((swift_name("requestSportsData()")));

/**
 * 发送来电提醒 (0x34)
 */
- (BOOL)sendCallReminderStatus:(int32_t)status number:(NSString *)number name:(NSString *)name __attribute__((swift_name("sendCallReminder(status:number:name:)")));

/**
 * 发送断开连接指令 (0x35)
 */
- (BOOL)sendDisconnectCommand __attribute__((swift_name("sendDisconnectCommand()")));

/**
 * 消息通知推送 (0x40)
 */
- (BOOL)sendNotificationCategory:(int32_t)category title:(NSString *)title body:(NSString *)body __attribute__((swift_name("sendNotification(category:title:body:)")));

/**
 * 发送震动/振动测试指令 (0x5E / 0x5F)
 */
- (BOOL)sendVibrationTestCmdId:(int32_t)cmdId enable:(BOOL)enable mode:(int32_t)mode dutyCycle:(int32_t)dutyCycle onTimeMs:(int32_t)onTimeMs offTimeMs:(int32_t)offTimeMs cycles:(int32_t)cycles __attribute__((swift_name("sendVibrationTest(cmdId:enable:mode:dutyCycle:onTimeMs:offTimeMs:cycles:)")));

/**
 * 传输壁纸/图片 (0x46)
 * @return Flow<OtaProgress> 报告图片发送进度
 */
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)sendWallpaperTypeIdWatch:(int8_t)typeIdWatch typeIdBmp:(int8_t)typeIdBmp imageBytes:(Zkbrain_parserKotlinByteArray *)imageBytes __attribute__((swift_name("sendWallpaper(typeIdWatch:typeIdBmp:imageBytes:)")));

/**
 * 主动测试/健康测量开关 (0x45)
 */
- (BOOL)setActiveMeasurementIsOpen:(BOOL)isOpen __attribute__((swift_name("setActiveMeasurement(isOpen:)")));

/**
 * 设置闹钟 (0x37)
 */
- (BOOL)setAlarmIndex:(int32_t)index type:(int32_t)type hour:(int32_t)hour minute:(int32_t)minute label:(NSString *)label __attribute__((swift_name("setAlarm(index:type:hour:minute:label:)")));

/**
 * 经典蓝牙开关控制 (0x5C)
 */
- (BOOL)setClassicBluetoothIsOpen:(BOOL)isOpen __attribute__((swift_name("setClassicBluetooth(isOpen:)")));

/**
 * 设置时间制式 (12h/24h) (0x44)
 * @param is24Hour true:24小时制, false:12小时制
 */
- (BOOL)setTimeFormatIs24Hour:(BOOL)is24Hour __attribute__((swift_name("setTimeFormat(is24Hour:)")));

/**
 * 设置公英制与温度单位 (0x41)
 * @param isMetric true:公制, false:英制
 * @param isCelsius true:摄氏度, false:华氏度
 */
- (BOOL)setUnitSystemIsMetric:(BOOL)isMetric isCelsius:(BOOL)isCelsius __attribute__((swift_name("setUnitSystem(isMetric:isCelsius:)")));
- (void)startJieliOtaMacAddress:(NSString *)macAddress firmwareBytes:(Zkbrain_parserKotlinByteArray *)firmwareBytes __attribute__((swift_name("startJieliOta(macAddress:firmwareBytes:)")));

/**
 * 🌟 到 Android/iOS 本地文件夹（自动扫描或指定路径）寻找 .ufw/.bin 固件并直接发起升级
 */
- (BOOL)startJieliOtaFromLocalFileMacAddress:(NSString *)macAddress customFilePath:(NSString * _Nullable)customFilePath __attribute__((swift_name("startJieliOtaFromLocalFile(macAddress:customFilePath:)")));
- (void)startScanTimeoutMillis:(int64_t)timeoutMillis isContinuous:(BOOL)isContinuous __attribute__((swift_name("startScan(timeoutMillis:isContinuous:)")));
- (void)stopScan __attribute__((swift_name("stopScan()")));

/**
 * 同步设备工作模式 (0x67)
 */
- (BOOL)syncDeviceWorkModeMode:(int32_t)mode state:(int32_t)state prompt:(NSString *)prompt __attribute__((swift_name("syncDeviceWorkMode(mode:state:prompt:)")));

/**
 * 同步女性健康数据 (0x58)
 */
- (BOOL)syncFemaleHealthYear:(int32_t)year month:(int32_t)month day:(int32_t)day mensLength:(int32_t)mensLength mensCycle:(int32_t)mensCycle status:(int32_t)status dayIndex:(int32_t)dayIndex __attribute__((swift_name("syncFemaleHealth(year:month:day:mensLength:mensCycle:status:dayIndex:)")));

/**
 * 同步语言 (0x39)
 */
- (BOOL)syncLanguageLangCode:(NSString *)langCode __attribute__((swift_name("syncLanguage(langCode:)")));

/**
 * 健康数据连续测试时长设置 (0x69)
 * @param enable 开关 (true:开启 1, false:关闭 0)
 * @param type 类型 (1:体温, 2:心率, 3:尿酸, 4:HRV, 5:呼吸, 6:血脂, 7:血压, 8:血糖, 9:血氧, 10:压力, 30:定时器)
 * @param startTimeMin 开始时间 (单位:分钟, 如8点=480, 0=从当前时间开始)
 * @param durationMin 测试时长 (单位:分钟)
 * @param intervalSec 数据上传时间间隔 (单位:秒)
 */
- (BOOL)syncSensorPeriodicityEnable:(BOOL)enable type:(int32_t)type startTimeMin:(int32_t)startTimeMin durationMin:(int32_t)durationMin intervalSec:(int32_t)intervalSec __attribute__((swift_name("syncSensorPeriodicity(enable:type:startTimeMin:durationMin:intervalSec:)")));

/**
 * 设置传感器异常阈值 (0x68)
 */
- (BOOL)syncSensorThresholdsEnable:(BOOL)enable type:(int32_t)type highVal:(int32_t)highVal lowVal:(int32_t)lowVal __attribute__((swift_name("syncSensorThresholds(enable:type:highVal:lowVal:)")));

/**
 * 同步 SOS 联系人号码 (0x66)
 */
- (BOOL)syncSosContactPhoneNumber:(NSString *)phoneNumber __attribute__((swift_name("syncSosContact(phoneNumber:)")));

/**
 * 同步 SOS 与跌倒使能 (0x65)
 */
- (BOOL)syncSosDropEnableSosEnable:(BOOL)sosEnable dropEnable:(BOOL)dropEnable __attribute__((swift_name("syncSosDropEnable(sosEnable:dropEnable:)")));

/**
 * 同步运动状态 (0x5A)
 * @param status 0:开始, 1:运行, 2:暂停, 3:恢复, 4:结束
 */
- (BOOL)syncSportsStatusSportId:(int32_t)sportId status:(int32_t)status shouldSave:(BOOL)shouldSave __attribute__((swift_name("syncSportsStatus(sportId:status:shouldSave:)")));

/**
 * 同步运动目标 (0x5B)
 */
- (BOOL)syncSportsTargetsStepTarget:(int32_t)stepTarget calorieTarget:(int32_t)calorieTarget distanceTarget:(int32_t)distanceTarget __attribute__((swift_name("syncSportsTargets(stepTarget:calorieTarget:distanceTarget:)")));
- (BOOL)syncTime __attribute__((swift_name("syncTime()")));
- (BOOL)syncUserProfileProfile:(Zkbrain_parserWatchUserProfile *)profile __attribute__((swift_name("syncUserProfile(profile:)")));

/**
 * 同步天气数据 (0x33)
 */
- (BOOL)syncWeatherMinTemp:(int32_t)minTemp maxTemp:(int32_t)maxTemp currentTemp:(int32_t)currentTemp dayOffset:(int32_t)dayOffset weatherIndex:(int32_t)weatherIndex cityName:(NSString *)cityName __attribute__((swift_name("syncWeather(minTemp:maxTemp:currentTemp:dayOffset:weatherIndex:cityName:)")));

/**
 * 开启/关闭立即测试操作 (0x60)
 */
- (BOOL)toggleImmediateTestType:(Zkbrain_parserWatchMeasureType *)type isStart:(BOOL)isStart __attribute__((swift_name("toggleImmediateTest(type:isStart:)")));
- (BOOL)toggleMeasurementType:(Zkbrain_parserWatchMeasureType *)type isOpen:(BOOL)isOpen intervalMin:(int32_t)intervalMin startMin:(int32_t)startMin endMin:(int32_t)endMin durationSec:(int32_t)durationSec __attribute__((swift_name("toggleMeasurement(type:isOpen:intervalMin:startMin:endMin:durationSec:)")));
- (BOOL)writeCommandCommand:(Zkbrain_parserKotlinByteArray *)command __attribute__((swift_name("writeCommand(command:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchMeasureType")))
@interface Zkbrain_parserWatchMeasureType : Zkbrain_parserKotlinEnum<Zkbrain_parserWatchMeasureType *>
@property (class, readonly) Zkbrain_parserWatchMeasureType *heartRate __attribute__((swift_name("heartRate")));
@property (class, readonly) Zkbrain_parserWatchMeasureType *bloodOxygen __attribute__((swift_name("bloodOxygen")));
@property (class, readonly) Zkbrain_parserWatchMeasureType *bloodPressure __attribute__((swift_name("bloodPressure")));
@property (class, readonly) Zkbrain_parserWatchMeasureType *temperature __attribute__((swift_name("temperature")));
@property (class, readonly) Zkbrain_parserWatchMeasureType *respiratoryRate __attribute__((swift_name("respiratoryRate")));
@property (class, readonly) Zkbrain_parserWatchMeasureType *emotion __attribute__((swift_name("emotion")));
@property (class, readonly) Zkbrain_parserWatchMeasureType *continuousEmotion __attribute__((swift_name("continuousEmotion")));
@property (class, readonly) NSArray<Zkbrain_parserWatchMeasureType *> *entries __attribute__((swift_name("entries")));
@property (readonly) int32_t code __attribute__((swift_name("code")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserWatchMeasureType *> *)values __attribute__((swift_name("values()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchNewSleepData")))
@interface Zkbrain_parserWatchNewSleepData : Zkbrain_parserWatchData
@property (readonly) NSArray<Zkbrain_parserWatchNewSleepNode *> *nodes __attribute__((swift_name("nodes")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp nodes:(NSArray<Zkbrain_parserWatchNewSleepNode *> *)nodes __attribute__((swift_name("init(timestamp:nodes:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchNewSleepData *)doCopyTimestamp:(int64_t)timestamp nodes:(NSArray<Zkbrain_parserWatchNewSleepNode *> *)nodes __attribute__((swift_name("doCopy(timestamp:nodes:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 11. 新睡眠数据节点与大包 (0x86) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchNewSleepNode")))
@interface Zkbrain_parserWatchNewSleepNode : Zkbrain_parserBase
@property (readonly) int32_t hour __attribute__((swift_name("hour")));
@property (readonly) int32_t minute __attribute__((swift_name("minute")));
@property (readonly) int32_t sleepMode __attribute__((swift_name("sleepMode")));
@property (readonly) int32_t status __attribute__((swift_name("status")));
- (instancetype)initWithHour:(int32_t)hour minute:(int32_t)minute status:(int32_t)status sleepMode:(int32_t)sleepMode __attribute__((swift_name("init(hour:minute:status:sleepMode:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchNewSleepNode *)doCopyHour:(int32_t)hour minute:(int32_t)minute status:(int32_t)status sleepMode:(int32_t)sleepMode __attribute__((swift_name("doCopy(hour:minute:status:sleepMode:)")));

/** 11. 新睡眠数据节点与大包 (0x86) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 11. 新睡眠数据节点与大包 (0x86) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 11. 新睡眠数据节点与大包 (0x86) */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchOtaManager")))
@interface Zkbrain_parserWatchOtaManager : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserWatchOtaManager *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)watchOtaManager __attribute__((swift_name("init()")));

/**
 * 3. 传输表盘 DIY 资源 (0x47 type 6,7,8)
 */
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)startDiyResourceFileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes resourceId:(int8_t)resourceId __attribute__((swift_name("startDiyResource(fileBytes:resourceId:)")));

/**
 * 1. 启动 OTA 升级 (0x47 type 0,1,2)
 */
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)startOtaFileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes versionStr:(NSString *)versionStr __attribute__((swift_name("startOta(fileBytes:versionStr:)")));

/**
 * 2. 传输表盘文件 (0x47 type 3,4,5)
 */
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)startWatchfaceFileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes watchfaceId:(int8_t)watchfaceId __attribute__((swift_name("startWatchface(fileBytes:watchfaceId:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchOtaPacketBuilder")))
@interface Zkbrain_parserWatchOtaPacketBuilder : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserWatchOtaPacketBuilder *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)watchOtaPacketBuilder __attribute__((swift_name("init()")));

/**
 * 8. DIY 资源文件传输包 (数值 7)
 */
- (Zkbrain_parserKotlinByteArray *)buildDiyResourceChunkPackNum:(int32_t)packNum address:(int64_t)address chunkData:(Zkbrain_parserKotlinByteArray *)chunkData __attribute__((swift_name("buildDiyResourceChunk(packNum:address:chunkData:)")));

/**
 * 9. DIY 资源文件结束包 (数值 8)
 */
- (Zkbrain_parserKotlinByteArray *)buildDiyResourceEnd __attribute__((swift_name("buildDiyResourceEnd()")));

/**
 * 7. DIY 资源文件开始包 (数值 6)
 */
- (Zkbrain_parserKotlinByteArray *)buildDiyResourceStartResourceId:(int8_t)resourceId __attribute__((swift_name("buildDiyResourceStart(resourceId:)")));

/**
 * 2. OTA 传输包 (数值 1)
 */
- (Zkbrain_parserKotlinByteArray *)buildOtaChunkPackNum:(int32_t)packNum address:(int64_t)address chunkData:(Zkbrain_parserKotlinByteArray *)chunkData __attribute__((swift_name("buildOtaChunk(packNum:address:chunkData:)")));

/**
 * 3. OTA 结束包 (数值 2)
 */
- (Zkbrain_parserKotlinByteArray *)buildOtaEnd __attribute__((swift_name("buildOtaEnd()")));

/**
 * 1. OTA 开始包 (数值 0)
 */
- (Zkbrain_parserKotlinByteArray *)buildOtaStartVersionStr:(NSString *)versionStr __attribute__((swift_name("buildOtaStart(versionStr:)")));

/**
 * 5. 表盘文件传输包 (数值 4)
 */
- (Zkbrain_parserKotlinByteArray *)buildWatchfaceChunkPackNum:(int32_t)packNum address:(int64_t)address chunkData:(Zkbrain_parserKotlinByteArray *)chunkData __attribute__((swift_name("buildWatchfaceChunk(packNum:address:chunkData:)")));

/**
 * 6. 表盘文件结束包 (数值 5)
 */
- (Zkbrain_parserKotlinByteArray *)buildWatchfaceEnd __attribute__((swift_name("buildWatchfaceEnd()")));

/**
 * 4. 表盘文件开始包 (数值 3)
 */
- (Zkbrain_parserKotlinByteArray *)buildWatchfaceStartWatchfaceId:(int8_t)watchfaceId __attribute__((swift_name("buildWatchfaceStart(watchfaceId:)")));
@end


/**
 * 手表协议封包引擎：负责将业务指令转化为手表可识别的 ByteArray 帧
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchPacketBuilder")))
@interface Zkbrain_parserWatchPacketBuilder : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserWatchPacketBuilder *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * 手表协议封包引擎：负责将业务指令转化为手表可识别的 ByteArray 帧
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)watchPacketBuilder __attribute__((swift_name("init()")));

/** 18. 主动心率/健康测量开关 (0x45) */
- (Zkbrain_parserKotlinByteArray *)buildActiveMeasurementTimestampSec:(int64_t)timestampSec isOpen:(BOOL)isOpen __attribute__((swift_name("buildActiveMeasurement(timestampSec:isOpen:)")));

/** 15. 设置闹钟 (0x37) */
- (Zkbrain_parserKotlinByteArray *)buildAlarmTimestampSec:(int64_t)timestampSec index:(int32_t)index type:(int32_t)type hour:(int32_t)hour minute:(int32_t)minute label:(NSString *)label __attribute__((swift_name("buildAlarm(timestampSec:index:type:hour:minute:label:)")));

/** 28. 请求基站定位 (0x64) */
- (Zkbrain_parserKotlinByteArray *)buildBaseStationLocateTimestampSec:(int64_t)timestampSec __attribute__((swift_name("buildBaseStationLocate(timestampSec:)")));

/** 4. 主动查询设备电量 (0x1A) */
- (Zkbrain_parserKotlinByteArray *)buildBatteryRequestTimestampSec:(int64_t)timestampSec __attribute__((swift_name("buildBatteryRequest(timestampSec:)")));

/** 13. 来电提醒 (0x34) */
- (Zkbrain_parserKotlinByteArray *)buildCallReminderTimestampSec:(int64_t)timestampSec status:(int32_t)status number:(NSString *)number name:(NSString *)name __attribute__((swift_name("buildCallReminder(timestampSec:status:number:name:)")));

/** 10. 经典蓝牙开关控制 (0x5C) */
- (Zkbrain_parserKotlinByteArray *)buildClassicBluetoothSwitchTimestampSec:(int64_t)timestampSec isOpen:(BOOL)isOpen __attribute__((swift_name("buildClassicBluetoothSwitch(timestampSec:isOpen:)")));

/** 一键生成当前时间的同步指令 */
- (Zkbrain_parserKotlinByteArray *)buildCurrentTimeSync __attribute__((swift_name("buildCurrentTimeSync()")));

/** 9. 设备控制：关机/重启/恢复出厂设置 (0x62) */
- (Zkbrain_parserKotlinByteArray *)buildDeviceControlTimestampSec:(int64_t)timestampSec action:(int32_t)action __attribute__((swift_name("buildDeviceControl(timestampSec:action:)")));

/** 31. 同步设备工作模式 (0x67) */
- (Zkbrain_parserKotlinByteArray *)buildDeviceWorkModeTimestampSec:(int64_t)timestampSec mode:(int32_t)mode state:(int32_t)state prompt:(NSString *)prompt __attribute__((swift_name("buildDeviceWorkMode(timestampSec:mode:state:prompt:)")));

/** 14. 断开连接 (0x35) */
- (Zkbrain_parserKotlinByteArray *)buildDisconnectCommandTimestampSec:(int64_t)timestampSec __attribute__((swift_name("buildDisconnectCommand(timestampSec:)")));

/** 22. 女性健康数据 (0x58) */
- (Zkbrain_parserKotlinByteArray *)buildFemaleHealthTimestampSec:(int64_t)timestampSec year:(int32_t)year month:(int32_t)month day:(int32_t)day mensLength:(int32_t)mensLength mensCycle:(int32_t)mensCycle status:(int32_t)status dayIndex:(int32_t)dayIndex __attribute__((swift_name("buildFemaleHealth(timestampSec:year:month:day:mensLength:mensCycle:status:dayIndex:)")));

/** 2. 查找手表 / 震动控制 (0x38) */
- (Zkbrain_parserKotlinByteArray *)buildFindWatchTimestampSec:(int64_t)timestampSec isStart:(BOOL)isStart __attribute__((swift_name("buildFindWatch(timestampSec:isStart:)")));

/** 6. 获取固件版本号 (0x57) */
- (Zkbrain_parserKotlinByteArray *)buildGetFirmwareVersionTimestampSec:(int64_t)timestampSec __attribute__((swift_name("buildGetFirmwareVersion(timestampSec:)")));

/** 5. 立即测试下发操作 (0x60) */
- (Zkbrain_parserKotlinByteArray *)buildImmediateTestTimestampSec:(int64_t)timestampSec type:(int32_t)type isStart:(BOOL)isStart __attribute__((swift_name("buildImmediateTest(timestampSec:type:isStart:)")));

/** 16. 同步语言 (0x39) */
- (Zkbrain_parserKotlinByteArray *)buildLanguageTimestampSec:(int64_t)timestampSec langCode:(NSString *)langCode __attribute__((swift_name("buildLanguage(timestampSec:langCode:)")));

/**
 * 构建 0x3A 开启/关闭实时测量指令
 */
- (Zkbrain_parserKotlinByteArray *)buildMeasureSwitchTimestampSec:(int64_t)timestampSec type:(int32_t)type isOpen:(BOOL)isOpen startMin:(int32_t)startMin endMin:(int32_t)endMin intervalMin:(int32_t)intervalMin durationSec:(int32_t)durationSec __attribute__((swift_name("buildMeasureSwitch(timestampSec:type:isOpen:startMin:endMin:intervalMin:durationSec:)")));

/** 11. 音乐播放控制 (0x48) */
- (Zkbrain_parserKotlinByteArray *)buildMusicControlTimestampSec:(int64_t)timestampSec action:(int32_t)action volume:(int32_t)volume __attribute__((swift_name("buildMusicControl(timestampSec:action:volume:)")));

/** 17. 消息推送 (0x40) */
- (Zkbrain_parserKotlinByteArray *)buildNotificationTimestampSec:(int64_t)timestampSec category:(int32_t)category title:(NSString *)title body:(NSString *)body __attribute__((swift_name("buildNotification(timestampSec:category:title:body:)")));

/** 34. 查询运动数据是否未读取 (0x6a) */
- (Zkbrain_parserKotlinByteArray *)buildQuerySportsUnreadTimestampSec:(int64_t)timestampSec type:(int32_t)type __attribute__((swift_name("buildQuerySportsUnread(timestampSec:type:)")));

/** 27. APP获取当前状态 (0x63) */
- (Zkbrain_parserKotlinByteArray *)buildRequestCurrentStatusTimestampSec:(int64_t)timestampSec __attribute__((swift_name("buildRequestCurrentStatus(timestampSec:)")));

/** 23. 获取/同步运动数据 (0x59) */
- (Zkbrain_parserKotlinByteArray *)buildRequestSportsDataTimestampSec:(int64_t)timestampSec __attribute__((swift_name("buildRequestSportsData(timestampSec:)")));

/** 31. 请求/测量 RRI 心率间期数据 (0x8D) */
- (Zkbrain_parserKotlinByteArray *)buildRriRequestTimestampSec:(int64_t)timestampSec payload:(Zkbrain_parserKotlinByteArray *)payload __attribute__((swift_name("buildRriRequest(timestampSec:payload:)")));

/** 3. 久坐提醒配置 */
- (Zkbrain_parserKotlinByteArray *)buildSedentaryReminderTimestampSec:(int64_t)timestampSec isOpen:(BOOL)isOpen startHour:(int32_t)startHour endHour:(int32_t)endHour intervalMin:(int32_t)intervalMin __attribute__((swift_name("buildSedentaryReminder(timestampSec:isOpen:startHour:endHour:intervalMin:)"))) __attribute__((deprecated("This command does not exist in the BLE protocol spec and is deprecated")));

/** 33. 健康数据连续测试时长设置 (0x69) */
- (Zkbrain_parserKotlinByteArray *)buildSensorPeriodicityTimestampSec:(int64_t)timestampSec enable:(BOOL)enable type:(int32_t)type startTimeMin:(int32_t)startTimeMin durationMin:(int32_t)durationMin intervalSec:(int32_t)intervalSec __attribute__((swift_name("buildSensorPeriodicity(timestampSec:enable:type:startTimeMin:durationMin:intervalSec:)")));

/** 32. 设置传感器异常阈值 (0x68) */
- (Zkbrain_parserKotlinByteArray *)buildSensorThresholdsTimestampSec:(int64_t)timestampSec enable:(BOOL)enable type:(int32_t)type highVal:(int32_t)highVal lowVal:(int32_t)lowVal __attribute__((swift_name("buildSensorThresholds(timestampSec:enable:type:highVal:lowVal:)")));

/** 30. 同步 SOS 联系人号码 (0x66) */
- (Zkbrain_parserKotlinByteArray *)buildSosContactTimestampSec:(int64_t)timestampSec phoneNumber:(NSString *)phoneNumber __attribute__((swift_name("buildSosContact(timestampSec:phoneNumber:)")));

/** 29. 同步 SOS 与跌倒使能 (0x65) */
- (Zkbrain_parserKotlinByteArray *)buildSosDropEnableTimestampSec:(int64_t)timestampSec sosEnable:(BOOL)sosEnable dropEnable:(BOOL)dropEnable __attribute__((swift_name("buildSosDropEnable(timestampSec:sosEnable:dropEnable:)")));

/** 24. 同步运动状态 (0x5A) */
- (Zkbrain_parserKotlinByteArray *)buildSportsStatusTimestampSec:(int64_t)timestampSec sportId:(int32_t)sportId status:(int32_t)status shouldSave:(BOOL)shouldSave __attribute__((swift_name("buildSportsStatus(timestampSec:sportId:status:shouldSave:)")));

/** 25. 同步运动目标 (0x5B) */
- (Zkbrain_parserKotlinByteArray *)buildSportsTargetsTimestampSec:(int64_t)timestampSec stepTarget:(int32_t)stepTarget calorieTarget:(int32_t)calorieTarget distanceTarget:(int32_t)distanceTarget __attribute__((swift_name("buildSportsTargets(timestampSec:stepTarget:calorieTarget:distanceTarget:)")));

/** 8. 设置时间制式 (0x44) */
- (Zkbrain_parserKotlinByteArray *)buildTimeFormatTimestampSec:(int64_t)timestampSec is24Hour:(BOOL)is24Hour __attribute__((swift_name("buildTimeFormat(timestampSec:is24Hour:)")));

/**
 * 构建 0x30 时间同步指令
 * @param isAndroid 跨平台标记：由于 Android 和 iOS 底层功耗差异，Android 必须传 true
 */
- (Zkbrain_parserKotlinByteArray *)buildTimeSyncTimestampSec:(int64_t)timestampSec year:(int32_t)year month:(int32_t)month day:(int32_t)day hour:(int32_t)hour minute:(int32_t)minute second:(int32_t)second timeZoneOffsetHours:(float)timeZoneOffsetHours isAndroid:(BOOL)isAndroid __attribute__((swift_name("buildTimeSync(timestampSec:year:month:day:hour:minute:second:timeZoneOffsetHours:isAndroid:)")));

/** 7. 设置公英制与温度单位 (0x41) */
- (Zkbrain_parserKotlinByteArray *)buildUnitSystemTimestampSec:(int64_t)timestampSec isMetric:(BOOL)isMetric isCelsius:(BOOL)isCelsius __attribute__((swift_name("buildUnitSystem(timestampSec:isMetric:isCelsius:)")));
- (Zkbrain_parserKotlinByteArray *)buildUserProfileTimestampSec:(int64_t)timestampSec isMale:(BOOL)isMale age:(int32_t)age heightCm:(int32_t)heightCm weightKg:(int32_t)weightKg __attribute__((swift_name("buildUserProfile(timestampSec:isMale:age:heightCm:weightKg:)")));

/** 1. 同步用户身体档案 (0x31, 12 字节载荷) */
- (Zkbrain_parserKotlinByteArray *)buildUserProfileTimestampSec:(int64_t)timestampSec isMale:(BOOL)isMale age:(int32_t)age heightCm:(int32_t)heightCm weightKg:(int32_t)weightKg targetSteps:(int32_t)targetSteps __attribute__((swift_name("buildUserProfile(timestampSec:isMale:age:heightCm:weightKg:targetSteps:)")));

/** 26. 震动/振动测试 (0x5E / 0x5F) */
- (Zkbrain_parserKotlinByteArray *)buildVibrationTestCmdId:(int32_t)cmdId timestampSec:(int64_t)timestampSec enable:(BOOL)enable mode:(int32_t)mode dutyCycle:(int32_t)dutyCycle onTimeMs:(int32_t)onTimeMs offTimeMs:(int32_t)offTimeMs cycles:(int32_t)cycles __attribute__((swift_name("buildVibrationTest(cmdId:timestampSec:enable:mode:dutyCycle:onTimeMs:offTimeMs:cycles:)")));

/** 20. 壁纸传输数据包 (0x46 type 1) */
- (Zkbrain_parserKotlinByteArray *)buildWallpaperChunkTimestampSec:(int64_t)timestampSec packNum:(int32_t)packNum chunkData:(Zkbrain_parserKotlinByteArray *)chunkData __attribute__((swift_name("buildWallpaperChunk(timestampSec:packNum:chunkData:)")));

/** 21. 壁纸传输结束包 (0x46 type 2) */
- (Zkbrain_parserKotlinByteArray *)buildWallpaperEndTimestampSec:(int64_t)timestampSec __attribute__((swift_name("buildWallpaperEnd(timestampSec:)")));

/** 19. 壁纸传输开始包 (0x46 type 0) */
- (Zkbrain_parserKotlinByteArray *)buildWallpaperStartTimestampSec:(int64_t)timestampSec typeIdWatch:(int8_t)typeIdWatch typeIdBmp:(int8_t)typeIdBmp totalNum:(int32_t)totalNum __attribute__((swift_name("buildWallpaperStart(timestampSec:typeIdWatch:typeIdBmp:totalNum:)")));

/** 12. 天气同步 (0x33) */
- (Zkbrain_parserKotlinByteArray *)buildWeatherTimestampSec:(int64_t)timestampSec minTemp:(int32_t)minTemp maxTemp:(int32_t)maxTemp currentTemp:(int32_t)currentTemp dayOffset:(int32_t)dayOffset weatherIndex:(int32_t)weatherIndex cityName:(NSString *)cityName __attribute__((swift_name("buildWeather(timestampSec:minTemp:maxTemp:currentTemp:dayOffset:weatherIndex:cityName:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchPacketParser")))
@interface Zkbrain_parserWatchPacketParser : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserWatchPacketParser *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)watchPacketParser __attribute__((swift_name("init()")));

/**
 * 🌟 第一道工序：流式防粘包/分包拼接切割引擎 (KMP 线程安全 + 零 NPE 防护版)
 * 解决底层并发蓝牙通知将多个 0xAA 数据包合并或分包（如 240B RRI 数据拆分推送）上报的问题
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)preProcessRawBytes:(Zkbrain_parserKotlinByteArray *)rawBytes completionHandler:(void (^)(NSArray<Zkbrain_parserWatchData *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("preProcess(rawBytes:completionHandler:)")));

/**
 * 重置缓存区 (断开重连时清空)
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)resetWithCompletionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("reset(completionHandler:)")));
@end


/** 10. 呼吸率数据 (0x85) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchRespiratoryRateData")))
@interface Zkbrain_parserWatchRespiratoryRateData : Zkbrain_parserWatchData
@property (readonly) int32_t respiratoryRate __attribute__((swift_name("respiratoryRate")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp respiratoryRate:(int32_t)respiratoryRate __attribute__((swift_name("init(timestamp:respiratoryRate:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchRespiratoryRateData *)doCopyTimestamp:(int64_t)timestamp respiratoryRate:(int32_t)respiratoryRate __attribute__((swift_name("doCopy(timestamp:respiratoryRate:)")));

/** 10. 呼吸率数据 (0x85) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 10. 呼吸率数据 (0x85) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 10. 呼吸率数据 (0x85) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 23. RRI 心率间期数据 (0x8D, 固定 240 字节载荷 / 120 个样本) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchRriData")))
@interface Zkbrain_parserWatchRriData : Zkbrain_parserWatchData
@property (readonly) Zkbrain_parserKotlinByteArray *rriBytes __attribute__((swift_name("rriBytes")));
@property (readonly) NSArray<Zkbrain_parserInt *> *rriList __attribute__((swift_name("rriList")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp rriBytes:(Zkbrain_parserKotlinByteArray *)rriBytes rriList:(NSArray<Zkbrain_parserInt *> *)rriList __attribute__((swift_name("init(timestamp:rriBytes:rriList:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchRriData *)doCopyTimestamp:(int64_t)timestamp rriBytes:(Zkbrain_parserKotlinByteArray *)rriBytes rriList:(NSArray<Zkbrain_parserInt *> *)rriList __attribute__((swift_name("doCopy(timestamp:rriBytes:rriList:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 23. RRI 心率间期数据 (0x8D, 固定 240 字节载荷 / 120 个样本) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 7. 跑步运动大包 (0x04) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchRunningData")))
@interface Zkbrain_parserWatchRunningData : Zkbrain_parserWatchData
@property (readonly) int32_t actualMileage __attribute__((swift_name("actualMileage")));
@property (readonly) int32_t actualTimeSec __attribute__((swift_name("actualTimeSec")));
@property (readonly) int32_t calories __attribute__((swift_name("calories")));
@property (readonly) NSArray<Zkbrain_parserWatchGpsPoint *> *gpsTrack __attribute__((swift_name("gpsTrack")));
@property (readonly) Zkbrain_parserKotlinByteArray *heartRateArray __attribute__((swift_name("heartRateArray")));
@property (readonly) int32_t mode __attribute__((swift_name("mode")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
@property (readonly) int32_t totalSteps __attribute__((swift_name("totalSteps")));
- (instancetype)initWithTimestamp:(int64_t)timestamp mode:(int32_t)mode actualMileage:(int32_t)actualMileage actualTimeSec:(int32_t)actualTimeSec calories:(int32_t)calories gpsTrack:(NSArray<Zkbrain_parserWatchGpsPoint *> *)gpsTrack heartRateArray:(Zkbrain_parserKotlinByteArray *)heartRateArray totalSteps:(int32_t)totalSteps __attribute__((swift_name("init(timestamp:mode:actualMileage:actualTimeSec:calories:gpsTrack:heartRateArray:totalSteps:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchRunningData *)doCopyTimestamp:(int64_t)timestamp mode:(int32_t)mode actualMileage:(int32_t)actualMileage actualTimeSec:(int32_t)actualTimeSec calories:(int32_t)calories gpsTrack:(NSArray<Zkbrain_parserWatchGpsPoint *> *)gpsTrack heartRateArray:(Zkbrain_parserKotlinByteArray *)heartRateArray totalSteps:(int32_t)totalSteps __attribute__((swift_name("doCopy(timestamp:mode:actualMileage:actualTimeSec:calories:gpsTrack:heartRateArray:totalSteps:)")));

/** 7. 跑步运动大包 (0x04) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 7. 跑步运动大包 (0x04) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 7. 跑步运动大包 (0x04) */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchSleepData")))
@interface Zkbrain_parserWatchSleepData : Zkbrain_parserWatchData
@property (readonly) NSArray<Zkbrain_parserWatchSleepNode *> *nodes __attribute__((swift_name("nodes")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp nodes:(NSArray<Zkbrain_parserWatchSleepNode *> *)nodes __attribute__((swift_name("init(timestamp:nodes:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchSleepData *)doCopyTimestamp:(int64_t)timestamp nodes:(NSArray<Zkbrain_parserWatchSleepNode *> *)nodes __attribute__((swift_name("doCopy(timestamp:nodes:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 5. 睡眠数据节点与大包 (0x03) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchSleepNode")))
@interface Zkbrain_parserWatchSleepNode : Zkbrain_parserBase
@property (readonly) int32_t hour __attribute__((swift_name("hour")));
@property (readonly) int32_t minute __attribute__((swift_name("minute")));
@property (readonly) int32_t status __attribute__((swift_name("status")));
- (instancetype)initWithHour:(int32_t)hour minute:(int32_t)minute status:(int32_t)status __attribute__((swift_name("init(hour:minute:status:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchSleepNode *)doCopyHour:(int32_t)hour minute:(int32_t)minute status:(int32_t)status __attribute__((swift_name("doCopy(hour:minute:status:)")));

/** 5. 睡眠数据节点与大包 (0x03) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 5. 睡眠数据节点与大包 (0x03) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 5. 睡眠数据节点与大包 (0x03) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 3. 血氧测量数据 (0x24) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchSpO2Data")))
@interface Zkbrain_parserWatchSpO2Data : Zkbrain_parserWatchData
@property (readonly) int32_t spO2Percentage __attribute__((swift_name("spO2Percentage")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp spO2Percentage:(int32_t)spO2Percentage __attribute__((swift_name("init(timestamp:spO2Percentage:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchSpO2Data *)doCopyTimestamp:(int64_t)timestamp spO2Percentage:(int32_t)spO2Percentage __attribute__((swift_name("doCopy(timestamp:spO2Percentage:)")));

/** 3. 血氧测量数据 (0x24) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 3. 血氧测量数据 (0x24) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 3. 血氧测量数据 (0x24) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 21. 运动数据未读状态 (0x6a) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchSportsUnreadStatus")))
@interface Zkbrain_parserWatchSportsUnreadStatus : Zkbrain_parserWatchData
@property (readonly) BOOL hasUnread __attribute__((swift_name("hasUnread")));
@property (readonly) int32_t queryType __attribute__((swift_name("queryType")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp queryType:(int32_t)queryType hasUnread:(BOOL)hasUnread __attribute__((swift_name("init(timestamp:queryType:hasUnread:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchSportsUnreadStatus *)doCopyTimestamp:(int64_t)timestamp queryType:(int32_t)queryType hasUnread:(BOOL)hasUnread __attribute__((swift_name("doCopy(timestamp:queryType:hasUnread:)")));

/** 21. 运动数据未读状态 (0x6a) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 21. 运动数据未读状态 (0x6a) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 21. 运动数据未读状态 (0x6a) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 1. 基础步数数据 (0x01) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchStepData")))
@interface Zkbrain_parserWatchStepData : Zkbrain_parserWatchData
@property (readonly) int32_t calories __attribute__((swift_name("calories")));
@property (readonly) int32_t distanceMeter __attribute__((swift_name("distanceMeter")));
@property (readonly) int32_t steps __attribute__((swift_name("steps")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp steps:(int32_t)steps distanceMeter:(int32_t)distanceMeter calories:(int32_t)calories __attribute__((swift_name("init(timestamp:steps:distanceMeter:calories:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchStepData *)doCopyTimestamp:(int64_t)timestamp steps:(int32_t)steps distanceMeter:(int32_t)distanceMeter calories:(int32_t)calories __attribute__((swift_name("doCopy(timestamp:steps:distanceMeter:calories:)")));

/** 1. 基础步数数据 (0x01) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 1. 基础步数数据 (0x01) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 1. 基础步数数据 (0x01) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 14. 计步总数据 (0x19) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchStepTotalData")))
@interface Zkbrain_parserWatchStepTotalData : Zkbrain_parserWatchData
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
@property (readonly) int32_t totalCalories __attribute__((swift_name("totalCalories")));
@property (readonly) int32_t totalDistanceMeter __attribute__((swift_name("totalDistanceMeter")));
@property (readonly) int32_t totalSteps __attribute__((swift_name("totalSteps")));
- (instancetype)initWithTimestamp:(int64_t)timestamp totalSteps:(int32_t)totalSteps totalDistanceMeter:(int32_t)totalDistanceMeter totalCalories:(int32_t)totalCalories __attribute__((swift_name("init(timestamp:totalSteps:totalDistanceMeter:totalCalories:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchStepTotalData *)doCopyTimestamp:(int64_t)timestamp totalSteps:(int32_t)totalSteps totalDistanceMeter:(int32_t)totalDistanceMeter totalCalories:(int32_t)totalCalories __attribute__((swift_name("doCopy(timestamp:totalSteps:totalDistanceMeter:totalCalories:)")));

/** 14. 计步总数据 (0x19) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 14. 计步总数据 (0x19) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 14. 计步总数据 (0x19) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 4. 系统状态摘要/确认包 (0x1A, 0x32) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchSystemStatus")))
@interface Zkbrain_parserWatchSystemStatus : Zkbrain_parserWatchData
@property (readonly) int32_t battery __attribute__((swift_name("battery")));
@property (readonly) BOOL isCharging __attribute__((swift_name("isCharging")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp battery:(int32_t)battery isCharging:(BOOL)isCharging __attribute__((swift_name("init(timestamp:battery:isCharging:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchSystemStatus *)doCopyTimestamp:(int64_t)timestamp battery:(int32_t)battery isCharging:(BOOL)isCharging __attribute__((swift_name("doCopy(timestamp:battery:isCharging:)")));

/** 4. 系统状态摘要/确认包 (0x1A, 0x32) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 4. 系统状态摘要/确认包 (0x1A, 0x32) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 4. 系统状态摘要/确认包 (0x1A, 0x32) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 9. 体温测量数据 (0x25) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchTemperatureData")))
@interface Zkbrain_parserWatchTemperatureData : Zkbrain_parserWatchData
@property (readonly) float temperatureCelsius __attribute__((swift_name("temperatureCelsius")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp temperatureCelsius:(float)temperatureCelsius __attribute__((swift_name("init(timestamp:temperatureCelsius:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchTemperatureData *)doCopyTimestamp:(int64_t)timestamp temperatureCelsius:(float)temperatureCelsius __attribute__((swift_name("doCopy(timestamp:temperatureCelsius:)")));

/** 9. 体温测量数据 (0x25) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 9. 体温测量数据 (0x25) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 9. 体温测量数据 (0x25) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 17. 兜底/未解析数据 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchUnknownData")))
@interface Zkbrain_parserWatchUnknownData : Zkbrain_parserWatchData
@property (readonly) int32_t commandId __attribute__((swift_name("commandId")));
@property (readonly) Zkbrain_parserKotlinByteArray *rawPayload __attribute__((swift_name("rawPayload")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithCommandId:(int32_t)commandId timestamp:(int64_t)timestamp rawPayload:(Zkbrain_parserKotlinByteArray *)rawPayload __attribute__((swift_name("init(commandId:timestamp:rawPayload:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchUnknownData *)doCopyCommandId:(int32_t)commandId timestamp:(int64_t)timestamp rawPayload:(Zkbrain_parserKotlinByteArray *)rawPayload __attribute__((swift_name("doCopy(commandId:timestamp:rawPayload:)")));

/** 17. 兜底/未解析数据 */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 17. 兜底/未解析数据 */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 17. 兜底/未解析数据 */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchUserProfile")))
@interface Zkbrain_parserWatchUserProfile : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserWatchUserProfileCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) int32_t age __attribute__((swift_name("age")));
@property (readonly) int32_t heightCm __attribute__((swift_name("heightCm")));
@property (readonly) BOOL isMale __attribute__((swift_name("isMale")));
@property (readonly) int32_t weightKg __attribute__((swift_name("weightKg")));
- (instancetype)initWithIsMale:(BOOL)isMale age:(int32_t)age heightCm:(int32_t)heightCm weightKg:(int32_t)weightKg __attribute__((swift_name("init(isMale:age:heightCm:weightKg:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchUserProfile *)doCopyIsMale:(BOOL)isMale age:(int32_t)age heightCm:(int32_t)heightCm weightKg:(int32_t)weightKg __attribute__((swift_name("doCopy(isMale:age:heightCm:weightKg:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchUserProfile.Companion")))
@interface Zkbrain_parserWatchUserProfileCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserWatchUserProfileCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) Zkbrain_parserWatchUserProfile *DEFAULT __attribute__((swift_name("DEFAULT")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
@end


/** 19. 佩戴状态数据 (0x1B) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchWearStatus")))
@interface Zkbrain_parserWatchWearStatus : Zkbrain_parserWatchData
@property (readonly) BOOL isWorn __attribute__((swift_name("isWorn")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp isWorn:(BOOL)isWorn __attribute__((swift_name("init(timestamp:isWorn:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchWearStatus *)doCopyTimestamp:(int64_t)timestamp isWorn:(BOOL)isWorn __attribute__((swift_name("doCopy(timestamp:isWorn:)")));

/** 19. 佩戴状态数据 (0x1B) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 19. 佩戴状态数据 (0x1B) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 19. 佩戴状态数据 (0x1B) */
- (NSString *)description __attribute__((swift_name("description()")));
@end


/** 20. 设备工作模式用户确认 (0x67) */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("WatchWorkModeConfirmation")))
@interface Zkbrain_parserWatchWorkModeConfirmation : Zkbrain_parserWatchData
@property (readonly) BOOL isConfirmed __attribute__((swift_name("isConfirmed")));
@property (readonly) int32_t mode __attribute__((swift_name("mode")));
@property (readonly) int64_t timestamp __attribute__((swift_name("timestamp")));
- (instancetype)initWithTimestamp:(int64_t)timestamp mode:(int32_t)mode isConfirmed:(BOOL)isConfirmed __attribute__((swift_name("init(timestamp:mode:isConfirmed:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserWatchWorkModeConfirmation *)doCopyTimestamp:(int64_t)timestamp mode:(int32_t)mode isConfirmed:(BOOL)isConfirmed __attribute__((swift_name("doCopy(timestamp:mode:isConfirmed:)")));

/** 20. 设备工作模式用户确认 (0x67) */
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/** 20. 设备工作模式用户确认 (0x67) */
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** 20. 设备工作模式用户确认 (0x67) */
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKLocalTime")))
@interface Zkbrain_parserZKLocalTime : Zkbrain_parserBase
@property (readonly) int32_t day __attribute__((swift_name("day")));
@property (readonly) int32_t hour __attribute__((swift_name("hour")));
@property (readonly) int32_t minute __attribute__((swift_name("minute")));
@property (readonly) int32_t month __attribute__((swift_name("month")));
@property (readonly) int32_t second __attribute__((swift_name("second")));
@property (readonly) float timeZoneOffsetHours __attribute__((swift_name("timeZoneOffsetHours")));
@property (readonly) int64_t timestampSec __attribute__((swift_name("timestampSec")));
@property (readonly) int32_t year __attribute__((swift_name("year")));
- (instancetype)initWithTimestampSec:(int64_t)timestampSec year:(int32_t)year month:(int32_t)month day:(int32_t)day hour:(int32_t)hour minute:(int32_t)minute second:(int32_t)second timeZoneOffsetHours:(float)timeZoneOffsetHours __attribute__((swift_name("init(timestampSec:year:month:day:hour:minute:second:timeZoneOffsetHours:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserZKLocalTime *)doCopyTimestampSec:(int64_t)timestampSec year:(int32_t)year month:(int32_t)month day:(int32_t)day hour:(int32_t)hour minute:(int32_t)minute second:(int32_t)second timeZoneOffsetHours:(float)timeZoneOffsetHours __attribute__((swift_name("doCopy(timestampSec:year:month:day:hour:minute:second:timeZoneOffsetHours:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("IosWatchScanner")))
@interface Zkbrain_parserIosWatchScanner : Zkbrain_parserBase
@property CBCentralManager * _Nullable centralManager __attribute__((swift_name("centralManager")));
@property (readonly) id<Zkbrain_parserKotlinx_coroutines_coreStateFlow> scannedDevices __attribute__((swift_name("scannedDevices")));
- (instancetype)initWithConfig:(Zkbrain_parserWatchConfig *)config connStateFlow:(id<Zkbrain_parserKotlinx_coroutines_coreMutableStateFlow>)connStateFlow __attribute__((swift_name("init(config:connStateFlow:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getPeripheralAddress:(NSString *)address completionHandler:(void (^)(CBPeripheral * _Nullable_result, NSError * _Nullable))completionHandler __attribute__((swift_name("getPeripheral(address:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)onPeripheralDiscoveredPeripheral:(CBPeripheral *)peripheral advertisementData:(NSDictionary<id, id> *)advertisementData rssi:(NSNumber *)rssi completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("onPeripheralDiscovered(peripheral:advertisementData:rssi:completionHandler:)")));
- (void)startScanTimeoutMillis:(int64_t)timeoutMillis isContinuous:(BOOL)isContinuous __attribute__((swift_name("startScan(timeoutMillis:isContinuous:)")));
- (void)stopScan __attribute__((swift_name("stopScan()")));
@end

@interface Zkbrain_parserZKBrainLogger (Extensions)

/**
 * 专供 iOS Swift 客户端调用的特化初始化接口
 * 彻底隐藏底层 Okio 依赖
 */
- (void)doInitIosEnableConsole:(BOOL)enableConsole enableFile:(BOOL)enableFile logFilePath:(NSString * _Nullable)logFilePath __attribute__((swift_name("doInitIos(enableConsole:enableFile:logFilePath:)")));
@end

@interface Zkbrain_parserWatchManager (Extensions)
- (id<Zkbrain_parserKotlinx_coroutines_coreFlow>)observeValidWatchesPeriodicallyTime:(int64_t)time intervalMillis:(int64_t)intervalMillis __attribute__((swift_name("observeValidWatchesPeriodically(time:intervalMillis:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinByteArray")))
@interface Zkbrain_parserKotlinByteArray : Zkbrain_parserBase
@property (readonly) int32_t size __attribute__((swift_name("size")));
+ (instancetype)arrayWithSize:(int32_t)size __attribute__((swift_name("init(size:)")));
+ (instancetype)arrayWithSize:(int32_t)size init:(Zkbrain_parserByte *(^)(Zkbrain_parserInt *))init __attribute__((swift_name("init(size:init:)")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (int8_t)getIndex:(int32_t)index __attribute__((swift_name("get(index:)")));
- (Zkbrain_parserKotlinByteIterator *)iterator __attribute__((swift_name("iterator()")));
- (void)setIndex:(int32_t)index value:(int8_t)value __attribute__((swift_name("set(index:value:)")));
@end

@interface Zkbrain_parserKotlinByteArray (Extensions)
- (NSData *)toNSData __attribute__((swift_name("toNSData()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("NSDataExtKt")))
@interface Zkbrain_parserNSDataExtKt : Zkbrain_parserBase

/**
 * 将 iOS 原生的 NSData 高效、安全地转换为 Kotlin 的 ByteArray
 */
+ (Zkbrain_parserKotlinByteArray *)toByteArray:(NSData *)receiver __attribute__((swift_name("toByteArray(_:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Platform_iosKt")))
@interface Zkbrain_parserPlatform_iosKt : Zkbrain_parserBase
+ (NSString *)platform __attribute__((swift_name("platform()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("ZKBrainInterfacesKt")))
@interface Zkbrain_parserZKBrainInterfacesKt : Zkbrain_parserBase
@property (class, readonly) id<Zkbrain_parserKotlinx_coroutines_coreMutableStateFlow> deviceStatesFlow __attribute__((swift_name("deviceStatesFlow"))) __attribute__((deprecated("Internal state flow, replaced by ZKBrainManager.connState and deviceStates")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("__SkieSuspendWrappersKt")))
@interface Zkbrain_parser__SkieSuspendWrappersKt : Zkbrain_parserBase
+ (void)Skie_Suspend__0__hasNextDispatchReceiver:(Zkbrain_parserSkieColdFlowIterator<id> *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__0__hasNext(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__100__execProcessDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver cmdAndArgs:(Zkbrain_parserKotlinArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env captureError:(BOOL)captureError charset:(Zkbrain_parserKorlibs_stringCharset *)charset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__100__execProcess(dispatchReceiver:cmdAndArgs:env:captureError:charset:suspendHandler:)")));
+ (void)Skie_Suspend__101__execToStringDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver cmdAndArgs:(NSArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env charset:(Zkbrain_parserKorlibs_stringCharset *)charset captureError:(BOOL)captureError throwOnError:(BOOL)throwOnError suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__101__execToString(dispatchReceiver:cmdAndArgs:env:charset:captureError:throwOnError:suspendHandler:)")));
+ (void)Skie_Suspend__102__execToStringDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver cmdAndArgs:(Zkbrain_parserKotlinArray<NSString *> *)cmdAndArgs charset:(Zkbrain_parserKorlibs_stringCharset *)charset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__102__execToString(dispatchReceiver:cmdAndArgs:charset:suspendHandler:)")));
+ (void)Skie_Suspend__103__existsDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__103__exists(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__104__getAttributeDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__104__getAttribute(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__105__getAttributesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__105__getAttributes(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__106__isCaseSensitiveDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__106__isCaseSensitive(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__107__isDirectoryDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__107__isDirectory(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__108__isFileDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__108__isFile(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__109__listDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__109__list(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__10__finishRecordingWithResultDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver options:(Zkbrain_parserFinishRecordOptions * _Nullable)options suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__10__finishRecordingWithResult(dispatchReceiver:options:suspendHandler:)")));
+ (void)Skie_Suspend__110__listNamesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__110__listNames(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__111__listRecursiveDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver filter:(Zkbrain_parserBoolean *(^)(Zkbrain_parserKorlibs_io_vfsVfsFile *))filter suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__111__listRecursive(dispatchReceiver:filter:suspendHandler:)")));
+ (void)Skie_Suspend__112__listRecursiveSimpleDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver filter:(Zkbrain_parserBoolean *(^)(Zkbrain_parserKorlibs_io_vfsVfsFile *))filter suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__112__listRecursiveSimple(dispatchReceiver:filter:suspendHandler:)")));
+ (void)Skie_Suspend__113__listSimpleDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__113__listSimple(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__114__mkdirDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__114__mkdir(dispatchReceiver:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__115__mkdirDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__115__mkdir(dispatchReceiver:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__116__mkdirsDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__116__mkdirs(dispatchReceiver:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__117__mkdirsDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__117__mkdirs(dispatchReceiver:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__118__openDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver mode:(Zkbrain_parserKorlibs_io_vfsVfsOpenMode *)mode suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__118__open(dispatchReceiver:mode:suspendHandler:)")));
+ (void)Skie_Suspend__119__openInputStreamDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__119__openInputStream(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__11__getAccountMeDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__11__getAccountMe(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__120__openUseDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver mode:(Zkbrain_parserKorlibs_io_vfsVfsOpenMode *)mode callback:(id _Nullable (^)(Zkbrain_parserKorlibs_io_streamAsyncStream *))callback suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__120__openUse(dispatchReceiver:mode:callback:suspendHandler:)")));
+ (void)Skie_Suspend__121__openUseItDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver mode:(Zkbrain_parserKorlibs_io_vfsVfsOpenMode *)mode callback:(id _Nullable (^)(Zkbrain_parserKorlibs_io_streamAsyncStream *))callback suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__121__openUseIt(dispatchReceiver:mode:callback:suspendHandler:)")));
+ (void)Skie_Suspend__122__passthruDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver cmdAndArgs:(NSArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env charset:(Zkbrain_parserKorlibs_stringCharset *)charset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__122__passthru(dispatchReceiver:cmdAndArgs:env:charset:suspendHandler:)")));
+ (void)Skie_Suspend__123__passthruDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver cmdAndArgs:(Zkbrain_parserKotlinArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env charset:(Zkbrain_parserKorlibs_stringCharset *)charset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__123__passthru(dispatchReceiver:cmdAndArgs:env:charset:suspendHandler:)")));
+ (void)Skie_Suspend__124__putDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver content:(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream>)content attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__124__put(dispatchReceiver:content:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__125__putDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver content:(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream>)content attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__125__put(dispatchReceiver:content:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__126__readDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__126__read(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__127__readAllDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__127__readAll(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__128__readBytesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__128__readBytes(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__129__readChunkDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver offset:(int64_t)offset size:(int32_t)size suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__129__readChunk(dispatchReceiver:offset:size:suspendHandler:)")));
+ (void)Skie_Suspend__12__loginMobileDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver email:(NSString *)email password:(NSString *)password suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__12__loginMobile(dispatchReceiver:email:password:suspendHandler:)")));
+ (void)Skie_Suspend__130__readLinesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver charset:(Zkbrain_parserKorlibs_stringCharset *)charset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__130__readLines(dispatchReceiver:charset:suspendHandler:)")));
+ (void)Skie_Suspend__131__readRangeBytesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver range:(Zkbrain_parserKotlinLongRange *)range suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__131__readRangeBytes(dispatchReceiver:range:suspendHandler:)")));
+ (void)Skie_Suspend__132__readRangeBytesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver range:(Zkbrain_parserKotlinIntRange *)range suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__132__readRangeBytes(dispatchReceiver:range:suspendHandler:)")));
+ (void)Skie_Suspend__133__readStringDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver charset:(Zkbrain_parserKorlibs_stringCharset *)charset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__133__readString(dispatchReceiver:charset:suspendHandler:)")));
+ (void)Skie_Suspend__134__redirectedDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver pathRedirector:(id<Zkbrain_parserKotlinSuspendFunction2>)pathRedirector suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__134__redirected(dispatchReceiver:pathRedirector:suspendHandler:)")));
+ (void)Skie_Suspend__135__renameDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver src:(NSString *)src dst:(NSString *)dst suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__135__rename(dispatchReceiver:src:dst:suspendHandler:)")));
+ (void)Skie_Suspend__136__renameToDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver dstPath:(NSString *)dstPath suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__136__renameTo(dispatchReceiver:dstPath:suspendHandler:)")));
+ (void)Skie_Suspend__137__setAttributesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__137__setAttributes(dispatchReceiver:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__138__setAttributesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__138__setAttributes(dispatchReceiver:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__139__setSizeDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver size:(int64_t)size suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__139__setSize(dispatchReceiver:size:suspendHandler:)")));
+ (void)Skie_Suspend__13__logoutMobileDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__13__logoutMobile(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__140__sizeDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__140__size(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__141__statDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__141__stat(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__142__takeIfExistsDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__142__takeIfExists(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__143__touchDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver time:(double)time atime:(double)atime suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__143__touch(dispatchReceiver:time:atime:suspendHandler:)")));
+ (void)Skie_Suspend__144__watchDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver handler:(id<Zkbrain_parserKotlinSuspendFunction1>)handler suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__144__watch(dispatchReceiver:handler:suspendHandler:)")));
+ (void)Skie_Suspend__145__writeDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver data:(Zkbrain_parserKotlinByteArray *)data attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__145__write(dispatchReceiver:data:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__146__writeBytesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver data:(Zkbrain_parserKotlinByteArray *)data attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__146__writeBytes(dispatchReceiver:data:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__147__writeChunkDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver data:(Zkbrain_parserKotlinByteArray *)data offset:(int64_t)offset resize:(BOOL)resize suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__147__writeChunk(dispatchReceiver:data:offset:resize:suspendHandler:)")));
+ (void)Skie_Suspend__148__writeFileDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver file:(Zkbrain_parserKorlibs_io_vfsVfsFile *)file attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__148__writeFile(dispatchReceiver:file:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__149__writeLinesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver lines:(id)lines charset:(Zkbrain_parserKorlibs_stringCharset *)charset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__149__writeLines(dispatchReceiver:lines:charset:suspendHandler:)")));
+ (void)Skie_Suspend__14__registerMobileDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver email:(NSString *)email password:(NSString *)password name:(NSString *)name suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__14__registerMobile(dispatchReceiver:email:password:name:suspendHandler:)")));
+ (void)Skie_Suspend__150__writeStreamDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver src:(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream>)src attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes autoClose:(BOOL)autoClose suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__150__writeStream(dispatchReceiver:src:attributes:autoClose:suspendHandler:)")));
+ (void)Skie_Suspend__151__writeStringDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver data:(NSString *)data attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes charset:(Zkbrain_parserKorlibs_stringCharset *)charset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__151__writeString(dispatchReceiver:data:attributes:charset:suspendHandler:)")));
+ (void)Skie_Suspend__152__readDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream>)dispatchReceiver buffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__152__read(dispatchReceiver:buffer:offset:len:suspendHandler:)")));
+ (void)Skie_Suspend__153__readDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream>)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__153__read(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__154__closeDispatchReceiver:(id<Zkbrain_parserKorlibs_platformAsyncCloseable>)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__154__close(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__155__invokeDispatchReceiver:(id<Zkbrain_parserKotlinSuspendFunction1>)dispatchReceiver p1:(id _Nullable)p1 suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__155__invoke(dispatchReceiver:p1:suspendHandler:)")));
+ (void)Skie_Suspend__156__invokeDispatchReceiver:(id<Zkbrain_parserKotlinSuspendFunction2>)dispatchReceiver p1:(id _Nullable)p1 p2:(id _Nullable)p2 suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__156__invoke(dispatchReceiver:p1:p2:suspendHandler:)")));
+ (void)Skie_Suspend__157__sizeDispatchReceiver:(Zkbrain_parserKorlibs_io_streamAsyncStream *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__157__size(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__158__setLengthDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncLengthStream>)dispatchReceiver value:(int64_t)value suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__158__setLength(dispatchReceiver:value:suspendHandler:)")));
+ (void)Skie_Suspend__159__getLengthDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncGetLengthStream>)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__159__getLength(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__15__updateProfileDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver name:(NSString *)name suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__15__updateProfile(dispatchReceiver:name:suspendHandler:)")));
+ (void)Skie_Suspend__160__hasLengthDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncGetLengthStream>)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__160__hasLength(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__161__writeDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncRAOutputStream>)dispatchReceiver position:(int64_t)position buffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__161__write(dispatchReceiver:position:buffer:offset:len:suspendHandler:)")));
+ (void)Skie_Suspend__162__readDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncRAInputStream>)dispatchReceiver position:(int64_t)position buffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__162__read(dispatchReceiver:position:buffer:offset:len:suspendHandler:)")));
+ (void)Skie_Suspend__163__eofDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncPositionLengthStream>)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__163__eof(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__164__getAvailableDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncPositionLengthStream>)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__164__getAvailable(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__165__hasAvailableDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncPositionLengthStream>)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__165__hasAvailable(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__166__setPositionDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncPositionStream>)dispatchReceiver value:(int64_t)value suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__166__setPosition(dispatchReceiver:value:suspendHandler:)")));
+ (void)Skie_Suspend__167__getPositionDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncGetPositionStream>)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__167__getPosition(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__168__writeDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncOutputStream>)dispatchReceiver buffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__168__write(dispatchReceiver:buffer:offset:len:suspendHandler:)")));
+ (void)Skie_Suspend__169__writeDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncOutputStream>)dispatchReceiver byte:(int32_t)byte suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__169__write(dispatchReceiver:byte:suspendHandler:)")));
+ (void)Skie_Suspend__16__fetchTokenDispatchReceiver:(id<Zkbrain_parserBrainscapeTokenProvider>)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__16__fetchToken(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__170__onErrDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsProcessHandler *)dispatchReceiver data:(Zkbrain_parserKotlinByteArray *)data suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__170__onErr(dispatchReceiver:data:suspendHandler:)")));
+ (void)Skie_Suspend__171__onOutDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsProcessHandler *)dispatchReceiver data:(Zkbrain_parserKotlinByteArray *)data suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__171__onOut(dispatchReceiver:data:suspendHandler:)")));

/**
 * @note This method has protected visibility in Kotlin source and is intended only for use by subclasses.
*/
+ (void)Skie_Suspend__172__checkExecFolderDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path cmdAndArgs:(NSArray<NSString *> *)cmdAndArgs suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__172__checkExecFolder(dispatchReceiver:path:cmdAndArgs:suspendHandler:)")));
+ (void)Skie_Suspend__173__chmodDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path mode:(int32_t)mode suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__173__chmod(dispatchReceiver:path:mode:suspendHandler:)")));
+ (void)Skie_Suspend__174__deleteDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__174__delete(dispatchReceiver:path:suspendHandler:)")));
+ (void)Skie_Suspend__175__execDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path cmdAndArgs:(NSArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env handler:(Zkbrain_parserKorlibs_io_vfsVfsProcessHandler *)handler suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__175__exec(dispatchReceiver:path:cmdAndArgs:env:handler:suspendHandler:)")));
+ (void)Skie_Suspend__176__getAttributesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__176__getAttributes(dispatchReceiver:path:suspendHandler:)")));
+ (void)Skie_Suspend__177__getUnderlyingUnscapedFileDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__177__getUnderlyingUnscapedFile(dispatchReceiver:path:suspendHandler:)")));
+ (void)Skie_Suspend__178__isCaseSensitiveDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__178__isCaseSensitive(dispatchReceiver:path:suspendHandler:)")));
+ (void)Skie_Suspend__179__listFlowDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__179__listFlow(dispatchReceiver:path:suspendHandler:)")));
+ (void)Skie_Suspend__17__changePasswordDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver currentPassword:(NSString *)currentPassword newPassword:(NSString *)newPassword suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__17__changePassword(dispatchReceiver:currentPassword:newPassword:suspendHandler:)")));
+ (void)Skie_Suspend__180__listSimpleDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__180__listSimple(dispatchReceiver:path:suspendHandler:)")));
+ (void)Skie_Suspend__181__mkdirDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__181__mkdir(dispatchReceiver:path:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__182__mkdirsDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__182__mkdirs(dispatchReceiver:path:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__183__openDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path mode:(Zkbrain_parserKorlibs_io_vfsVfsOpenMode *)mode suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__183__open(dispatchReceiver:path:mode:suspendHandler:)")));
+ (void)Skie_Suspend__184__openInputStreamDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__184__openInputStream(dispatchReceiver:path:suspendHandler:)")));
+ (void)Skie_Suspend__185__putDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path content:(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream>)content attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__185__put(dispatchReceiver:path:content:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__186__putDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path content:(Zkbrain_parserKotlinByteArray *)content attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__186__put(dispatchReceiver:path:content:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__187__readChunkDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path offset:(int64_t)offset size:(int32_t)size suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__187__readChunk(dispatchReceiver:path:offset:size:suspendHandler:)")));
+ (void)Skie_Suspend__188__readRangeDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path range:(Zkbrain_parserKotlinLongRange *)range suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__188__readRange(dispatchReceiver:path:range:suspendHandler:)")));
+ (void)Skie_Suspend__189__renameDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver src:(NSString *)src dst:(NSString *)dst suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__189__rename(dispatchReceiver:src:dst:suspendHandler:)")));
+ (void)Skie_Suspend__18__fetchReportHtmlDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver sessionId:(NSString *)sessionId lang:(NSString *)lang suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__18__fetchReportHtml(dispatchReceiver:sessionId:lang:suspendHandler:)")));
+ (void)Skie_Suspend__190__rmdirDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__190__rmdir(dispatchReceiver:path:suspendHandler:)")));
+ (void)Skie_Suspend__191__setAttributesDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__191__setAttributes(dispatchReceiver:path:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__192__setSizeDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path size:(int64_t)size suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__192__setSize(dispatchReceiver:path:size:suspendHandler:)")));
+ (void)Skie_Suspend__193__statDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__193__stat(dispatchReceiver:path:suspendHandler:)")));
+ (void)Skie_Suspend__194__touchDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path time:(double)time atime:(double)atime suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__194__touch(dispatchReceiver:path:time:atime:suspendHandler:)")));
+ (void)Skie_Suspend__195__watchDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path handler:(void (^)(Zkbrain_parserKorlibs_io_vfsVfsFileEvent *))handler suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__195__watch(dispatchReceiver:path:handler:suspendHandler:)")));
+ (void)Skie_Suspend__196__writeChunkDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfs *)dispatchReceiver path:(NSString *)path data:(Zkbrain_parserKotlinByteArray *)data offset:(int64_t)offset resize:(BOOL)resize suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__196__writeChunk(dispatchReceiver:path:data:offset:resize:suspendHandler:)")));
+ (void)Skie_Suspend__197__openReadDispatchReceiver:(id<Zkbrain_parserKorlibs_io_streamAsyncInputOpenable>)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__197__openRead(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__198__stitchDispatchReceiver:(Zkbrain_parserZKBrainBaselineStitcher *)dispatchReceiver sessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder events:(NSArray<Zkbrain_parserEventRecord *> *)events baselinePayload:(Zkbrain_parserBaselineBundle * _Nullable)baselinePayload baselineId:(NSString * _Nullable)baselineId sessionDurationMs:(int64_t)sessionDurationMs isBaselineSession:(BOOL)isBaselineSession currentSampleRate:(int32_t)currentSampleRate userId:(NSString * _Nullable)userId deviceSn:(NSString * _Nullable)deviceSn suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__198__stitch(dispatchReceiver:sessionFolder:events:baselinePayload:baselineId:sessionDurationMs:isBaselineSession:currentSampleRate:userId:deviceSn:suspendHandler:)")));
+ (void)Skie_Suspend__199__cancelRecordingDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__199__cancelRecording(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__19__getAccountMeDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__19__getAccountMe(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__1__collectDispatchReceiver:(id<Zkbrain_parserKotlinx_coroutines_coreFlow>)dispatchReceiver collector:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)collector suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__1__collect(dispatchReceiver:collector:suspendHandler:)")));
+ (void)Skie_Suspend__200__deletePendingBaselineDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver baselineId:(NSString *)baselineId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__200__deletePendingBaseline(dispatchReceiver:baselineId:suspendHandler:)")));
+ (void)Skie_Suspend__201__deletePendingSessionDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver sessionId:(NSString *)sessionId deleteLocalFile:(BOOL)deleteLocalFile suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__201__deletePendingSession(dispatchReceiver:sessionId:deleteLocalFile:suspendHandler:)")));
+ (void)Skie_Suspend__202__fetchBaselineDetailDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__202__fetchBaselineDetail(dispatchReceiver:userId:deviceModel:sdkVersion:suspendHandler:)")));
+ (void)Skie_Suspend__203__fetchBaselineDetailDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver baselineId:(int64_t)baselineId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__203__fetchBaselineDetail(dispatchReceiver:baselineId:suspendHandler:)")));
+ (void)Skie_Suspend__204__fetchCurrentDeviceSessionHistoryDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver page:(int32_t)page pageSize:(int32_t)pageSize status:(Zkbrain_parserInt * _Nullable)status suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__204__fetchCurrentDeviceSessionHistory(dispatchReceiver:page:pageSize:status:suspendHandler:)")));
+ (void)Skie_Suspend__205__fetchDeviceBySnDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver sn:(NSString *)sn suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__205__fetchDeviceBySn(dispatchReceiver:sn:suspendHandler:)")));
+ (void)Skie_Suspend__206__fetchDeviceListDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver page:(int32_t)page pageSize:(int32_t)pageSize userId:(NSString * _Nullable)userId sn:(NSString * _Nullable)sn createTimeStart:(NSString * _Nullable)createTimeStart createTimeEnd:(NSString * _Nullable)createTimeEnd suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__206__fetchDeviceList(dispatchReceiver:page:pageSize:userId:sn:createTimeStart:createTimeEnd:suspendHandler:)")));
+ (void)Skie_Suspend__207__fetchDevicesByUserIdDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__207__fetchDevicesByUserId(dispatchReceiver:userId:suspendHandler:)")));
+ (void)Skie_Suspend__208__fetchReportPresignDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver sessionId:(NSString *)sessionId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__208__fetchReportPresign(dispatchReceiver:sessionId:suspendHandler:)")));
+ (void)Skie_Suspend__209__fetchSessionDetailDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver sessionId:(NSString *)sessionId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__209__fetchSessionDetail(dispatchReceiver:sessionId:suspendHandler:)")));
+ (void)Skie_Suspend__20__getSessionDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver sessionId:(NSString *)sessionId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__20__getSession(dispatchReceiver:sessionId:suspendHandler:)")));
+ (void)Skie_Suspend__210__fetchSessionHistoryDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver page:(int32_t)page pageSize:(int32_t)pageSize snFilter:(NSString * _Nullable)snFilter status:(Zkbrain_parserInt * _Nullable)status startTime:(NSString * _Nullable)startTime endTime:(NSString * _Nullable)endTime keyword:(NSString * _Nullable)keyword suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__210__fetchSessionHistory(dispatchReceiver:page:pageSize:snFilter:status:startTime:endTime:keyword:suspendHandler:)")));
+ (void)Skie_Suspend__211__fetchUserBaselinesDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__211__fetchUserBaselines(dispatchReceiver:userId:limit:offset:suspendHandler:)")));
+ (void)Skie_Suspend__212__fetchUserSessionHistoryDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__212__fetchUserSessionHistory(dispatchReceiver:userId:limit:offset:suspendHandler:)")));
+ (void)Skie_Suspend__213__finishBaselineRecordingAndUploadDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver minUploadBytes:(int32_t)minUploadBytes pollUntilEnabled:(BOOL)pollUntilEnabled skipQualityCheck:(BOOL)skipQualityCheck pollIntervalMs:(int64_t)pollIntervalMs pollMaxWaitMs:(int64_t)pollMaxWaitMs onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__213__finishBaselineRecordingAndUpload(dispatchReceiver:minUploadBytes:pollUntilEnabled:skipQualityCheck:pollIntervalMs:pollMaxWaitMs:onUploadProgress:suspendHandler:)")));
+ (void)Skie_Suspend__214__finishRecordingAndUploadDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver autoUpload:(BOOL)autoUpload startProcess:(BOOL)startProcess pollResult:(BOOL)pollResult language:(NSString *)language pollIntervalMs:(int64_t)pollIntervalMs pollMaxWaitMs:(int64_t)pollMaxWaitMs skipQualityCheck:(BOOL)skipQualityCheck onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress onPollProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onPollProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__214__finishRecordingAndUpload(dispatchReceiver:autoUpload:startProcess:pollResult:language:pollIntervalMs:pollMaxWaitMs:skipQualityCheck:onUploadProgress:onPollProgress:suspendHandler:)")));
+ (void)Skie_Suspend__215__hasCloudBaselineDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString * _Nullable)sdkVersion suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__215__hasCloudBaseline(dispatchReceiver:userId:deviceModel:sdkVersion:suspendHandler:)")));
+ (void)Skie_Suspend__216__initBaselineDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion fileName:(NSString *)fileName suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__216__initBaseline(dispatchReceiver:userId:deviceModel:sdkVersion:fileName:suspendHandler:)")));
+ (void)Skie_Suspend__217__initCloudSessionDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId fileName:(NSString *)fileName fileSignature:(NSString * _Nullable)fileSignature sn:(NSString * _Nullable)sn suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__217__initCloudSession(dispatchReceiver:userId:fileName:fileSignature:sn:suspendHandler:)")));
+ (void)Skie_Suspend__218__listPendingBaselinesDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__218__listPendingBaselines(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__219__listPendingSessionsDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__219__listPendingSessions(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__21__getSessionsByUserIdDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver userId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__21__getSessionsByUserId(dispatchReceiver:userId:limit:offset:suspendHandler:)")));
+ (void)Skie_Suspend__220__loginDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__220__login(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__221__pollReportPresignUntilCompleteDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver sessionId:(NSString *)sessionId intervalMs:(int64_t)intervalMs maxWaitMs:(int64_t)maxWaitMs onProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__221__pollReportPresignUntilComplete(dispatchReceiver:sessionId:intervalMs:maxWaitMs:onProgress:suspendHandler:)")));
+ (void)Skie_Suspend__222__registerDeviceDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver device:(Zkbrain_parserDeviceRequest *)device suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__222__registerDevice(dispatchReceiver:device:suspendHandler:)")));
+ (void)Skie_Suspend__223__resetRecordingDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__223__resetRecording(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__224__retryUploadLastBaselineDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString *)sdkVersion pollUntilEnabled:(BOOL)pollUntilEnabled onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__224__retryUploadLastBaseline(dispatchReceiver:userId:deviceModel:sdkVersion:pollUntilEnabled:onUploadProgress:suspendHandler:)")));
+ (void)Skie_Suspend__225__retryUploadPendingBaselineDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver baselineId:(NSString *)baselineId pollUntilEnabled:(BOOL)pollUntilEnabled pollIntervalMs:(int64_t)pollIntervalMs pollMaxWaitMs:(int64_t)pollMaxWaitMs onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__225__retryUploadPendingBaseline(dispatchReceiver:baselineId:pollUntilEnabled:pollIntervalMs:pollMaxWaitMs:onUploadProgress:suspendHandler:)")));
+ (void)Skie_Suspend__226__retryUploadPendingSessionDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver sessionId:(NSString *)sessionId language:(NSString *)language pollResult:(BOOL)pollResult pollIntervalMs:(int64_t)pollIntervalMs pollMaxWaitMs:(int64_t)pollMaxWaitMs onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress onPollProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onPollProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__226__retryUploadPendingSession(dispatchReceiver:sessionId:language:pollResult:pollIntervalMs:pollMaxWaitMs:onUploadProgress:onPollProgress:suspendHandler:)")));
+ (void)Skie_Suspend__227__startBaselineRecordingDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId sn:(NSString * _Nullable)sn deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString *)sdkVersion fileName:(NSString *)fileName qualityConfig:(Zkbrain_parserRecordQualityConfig * _Nullable)qualityConfig requireDeviceConnected:(BOOL)requireDeviceConnected forceRestart:(BOOL)forceRestart suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__227__startBaselineRecording(dispatchReceiver:userId:sn:deviceModel:sdkVersion:fileName:qualityConfig:requireDeviceConnected:forceRestart:suspendHandler:)")));
+ (void)Skie_Suspend__228__startCloudSessionAnalysisDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver sessionId:(NSString *)sessionId language:(NSString *)language suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__228__startCloudSessionAnalysis(dispatchReceiver:sessionId:language:suspendHandler:)")));
+ (void)Skie_Suspend__229__startRecordingDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver params:(Zkbrain_parserCloudRecordStartParams *)params suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__229__startRecording(dispatchReceiver:params:suspendHandler:)")));
+ (void)Skie_Suspend__22__initSessionDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver req:(Zkbrain_parserInitSessionRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__22__initSession(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__230__submitBaselineDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId fileKey:(NSString * _Nullable)fileKey deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__230__submitBaseline(dispatchReceiver:userId:fileKey:deviceModel:sdkVersion:suspendHandler:)")));
+ (void)Skie_Suspend__231__syncAllPendingBaselinesDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver pollUntilEnabled:(BOOL)pollUntilEnabled onItemProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *, NSString *))onItemProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__231__syncAllPendingBaselines(dispatchReceiver:pollUntilEnabled:onItemProgress:suspendHandler:)")));
+ (void)Skie_Suspend__232__syncAllPendingSessionsDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver language:(NSString *)language pollResult:(BOOL)pollResult onItemProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *, NSString *))onItemProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__232__syncAllPendingSessions(dispatchReceiver:language:pollResult:onItemProgress:suspendHandler:)")));
+ (void)Skie_Suspend__233__updateDeviceDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver deviceId:(NSString *)deviceId device:(Zkbrain_parserDeviceResponseData *)device suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__233__updateDevice(dispatchReceiver:deviceId:device:suspendHandler:)")));
+ (void)Skie_Suspend__234__uploadBaselineBundleDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver userId:(NSString *)userId bundle:(Zkbrain_parserBaselineBundle *)bundle deviceModel:(NSString * _Nullable)deviceModel sdkVersion:(NSString *)sdkVersion fileName:(NSString * _Nullable)fileName minUploadBytes:(int32_t)minUploadBytes pollUntilEnabled:(BOOL)pollUntilEnabled pollIntervalMs:(int64_t)pollIntervalMs pollMaxWaitMs:(int64_t)pollMaxWaitMs onUploadProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onUploadProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__234__uploadBaselineBundle(dispatchReceiver:userId:bundle:deviceModel:sdkVersion:fileName:minUploadBytes:pollUntilEnabled:pollIntervalMs:pollMaxWaitMs:onUploadProgress:suspendHandler:)")));
+ (void)Skie_Suspend__235__uploadBaselineFileDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver presignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo fileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes fileName:(NSString *)fileName onProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__235__uploadBaselineFile(dispatchReceiver:presignedInfo:fileBytes:fileName:onProgress:suspendHandler:)")));
+ (void)Skie_Suspend__236__uploadSessionFileDispatchReceiver:(Zkbrain_parserZKBrainCloudRecordManager *)dispatchReceiver presignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo fileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes fileName:(NSString *)fileName onProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__236__uploadSessionFile(dispatchReceiver:presignedInfo:fileBytes:fileName:onProgress:suspendHandler:)")));
+ (void)Skie_Suspend__237__closeStorageDispatchReceiver:(Zkbrain_parserZKBrainDataPipeline *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__237__closeStorage(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__238__initStorageDispatchReceiver:(Zkbrain_parserZKBrainDataPipeline *)dispatchReceiver sessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__238__initStorage(dispatchReceiver:sessionFolder:suspendHandler:)")));
+ (void)Skie_Suspend__239__packSessionFolderDispatchReceiver:(Zkbrain_parserZKBrainMiniZipCompanion *)dispatchReceiver sessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder filesToPack:(NSArray<NSString *> *)filesToPack compress:(BOOL)compress minSizeBytes:(int32_t)minSizeBytes maxSizeBytes:(int32_t)maxSizeBytes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__239__packSessionFolder(dispatchReceiver:sessionFolder:filesToPack:compress:minSizeBytes:maxSizeBytes:suspendHandler:)")));
+ (void)Skie_Suspend__23__listSessionsDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver page:(int32_t)page pageSize:(int32_t)pageSize status:(Zkbrain_parserInt * _Nullable)status keyword:(NSString * _Nullable)keyword startTime:(NSString * _Nullable)startTime endTime:(NSString * _Nullable)endTime suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__23__listSessions(dispatchReceiver:page:pageSize:status:keyword:startTime:endTime:suspendHandler:)")));
+ (void)Skie_Suspend__240__packSessionDispatchReceiver:(Zkbrain_parserZKBrainRecordPacker *)dispatchReceiver context:(Zkbrain_parserRecordContextParams *)context sessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder baseDir:(Zkbrain_parserKorlibs_io_vfsVfsFile *)baseDir startTimestamp:(int64_t)startTimestamp endTimeMs:(int64_t)endTimeMs currentSampleRate:(int32_t)currentSampleRate measuredSampleRate:(int32_t)measuredSampleRate sampleRatesPerSecond:(NSArray<Zkbrain_parserInt *> *)sampleRatesPerSecond abnormalSampleRates:(NSArray<Zkbrain_parserAbnormalFpsRecord *> *)abnormalSampleRates stitchResult:(Zkbrain_parserLocalBaselineStitchResult *)stitchResult isPersonalMode:(BOOL)isPersonalMode options:(Zkbrain_parserFinishRecordOptions * _Nullable)options serverPublicKeyPem:(NSString *)serverPublicKeyPem baselineId:(NSString * _Nullable)baselineId isBaselineSession:(BOOL)isBaselineSession jsonFormat:(Zkbrain_parserKotlinx_serialization_jsonJson *)jsonFormat suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__240__packSession(dispatchReceiver:context:sessionFolder:baseDir:startTimestamp:endTimeMs:currentSampleRate:measuredSampleRate:sampleRatesPerSecond:abnormalSampleRates:stitchResult:isPersonalMode:options:serverPublicKeyPem:baselineId:isBaselineSession:jsonFormat:suspendHandler:)")));
+ (void)Skie_Suspend__241__uploadAndAnalyzeDispatchReceiver:(Zkbrain_parserZKBrainRecordUploader *)dispatchReceiver targetZip:(Zkbrain_parserKorlibs_io_vfsVfsFile *)targetZip targetSessionId:(NSString *)targetSessionId isPersonalMode:(BOOL)isPersonalMode mobileApiClient:(Zkbrain_parserBrainscapeMobileApiClient *)mobileApiClient enterpriseApiClient:(Zkbrain_parserBrainscapeEnterpriseApiClient *)enterpriseApiClient autoUpload:(BOOL)autoUpload startProcess:(BOOL)startProcess pollResult:(BOOL)pollResult suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__241__uploadAndAnalyze(dispatchReceiver:targetZip:targetSessionId:isPersonalMode:mobileApiClient:enterpriseApiClient:autoUpload:startProcess:pollResult:suspendHandler:)")));
+ (void)Skie_Suspend__242__getAvailableDatesDispatchReceiver:(Zkbrain_parserWatchDataLogger *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__242__getAvailableDates(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__243__getAvailableTypesForDateDispatchReceiver:(Zkbrain_parserWatchDataLogger *)dispatchReceiver date:(NSString *)date suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__243__getAvailableTypesForDate(dispatchReceiver:date:suspendHandler:)")));
+ (void)Skie_Suspend__244__readDataDispatchReceiver:(Zkbrain_parserWatchDataLogger *)dispatchReceiver date:(NSString *)date type:(NSString *)type suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__244__readData(dispatchReceiver:date:type:suspendHandler:)")));
+ (void)Skie_Suspend__245__preProcessDispatchReceiver:(Zkbrain_parserWatchPacketParser *)dispatchReceiver rawBytes:(Zkbrain_parserKotlinByteArray *)rawBytes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__245__preProcess(dispatchReceiver:rawBytes:suspendHandler:)")));
+ (void)Skie_Suspend__246__resetDispatchReceiver:(Zkbrain_parserWatchPacketParser *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__246__reset(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__247__getPeripheralDispatchReceiver:(Zkbrain_parserIosWatchScanner *)dispatchReceiver address:(NSString *)address suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__247__getPeripheral(dispatchReceiver:address:suspendHandler:)")));
+ (void)Skie_Suspend__248__onPeripheralDiscoveredDispatchReceiver:(Zkbrain_parserIosWatchScanner *)dispatchReceiver peripheral:(CBPeripheral *)peripheral advertisementData:(NSDictionary<id, id> *)advertisementData rssi:(NSNumber *)rssi suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__248__onPeripheralDiscovered(dispatchReceiver:peripheral:advertisementData:rssi:suspendHandler:)")));
+ (void)Skie_Suspend__24__loginDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver req:(Zkbrain_parserMobileLoginRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__24__login(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__25__logoutDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__25__logout(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__26__pollSessionUntilCompleteDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver sessionId:(NSString *)sessionId maxRetries:(int32_t)maxRetries delayMs:(int64_t)delayMs onProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__26__pollSessionUntilComplete(dispatchReceiver:sessionId:maxRetries:delayMs:onProgress:suspendHandler:)")));
+ (void)Skie_Suspend__27__registerDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver req:(Zkbrain_parserMobileRegisterRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__27__register(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__28__startSessionDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver sessionId:(NSString *)sessionId language:(NSString *)language suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__28__startSession(dispatchReceiver:sessionId:language:suspendHandler:)")));
+ (void)Skie_Suspend__29__updateProfileDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver name:(NSString *)name suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__29__updateProfile(dispatchReceiver:name:suspendHandler:)")));
+ (void)Skie_Suspend__2__emitDispatchReceiver:(id<Zkbrain_parserKotlinx_coroutines_coreFlowCollector>)dispatchReceiver value:(id _Nullable)value suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__2__emit(dispatchReceiver:value:suspendHandler:)")));
+ (void)Skie_Suspend__30__uploadToPresignedUrlDispatchReceiver:(Zkbrain_parserBrainscapeMobileApiClient *)dispatchReceiver presignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo fileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes fileName:(NSString *)fileName onProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *))onProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__30__uploadToPresignedUrl(dispatchReceiver:presignedInfo:fileBytes:fileName:onProgress:suspendHandler:)")));
+ (void)Skie_Suspend__31__addDeviceDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver device:(Zkbrain_parserDeviceRequest *)device suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__31__addDevice(dispatchReceiver:device:suspendHandler:)")));
+ (void)Skie_Suspend__32__createBaselineDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver req:(Zkbrain_parserBaselineRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__32__createBaseline(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__33__ensureTokenDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__33__ensureToken(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__34__getBaselineDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver baselineId:(int64_t)baselineId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__34__getBaseline(dispatchReceiver:baselineId:suspendHandler:)")));
+ (void)Skie_Suspend__35__getDeviceBySnDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver sn:(NSString *)sn suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__35__getDeviceBySn(dispatchReceiver:sn:suspendHandler:)")));
+ (void)Skie_Suspend__36__getReportPresignDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver sessionId:(NSString *)sessionId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__36__getReportPresign(dispatchReceiver:sessionId:suspendHandler:)")));
+ (void)Skie_Suspend__37__getSessionDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver sessionId:(NSString *)sessionId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__37__getSession(dispatchReceiver:sessionId:suspendHandler:)")));
+ (void)Skie_Suspend__38__getUserBaselineDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver userId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__38__getUserBaseline(dispatchReceiver:userId:deviceModel:sdkVersion:suspendHandler:)")));
+ (void)Skie_Suspend__39__getUserBaselineDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver baselineId:(int64_t)baselineId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__39__getUserBaseline(dispatchReceiver:baselineId:suspendHandler:)")));
+ (void)Skie_Suspend__3__scanAndGetValidDevicesDispatchReceiver:(Zkbrain_parserZKBrainManager *)dispatchReceiver timeoutMillis:(int64_t)timeoutMillis suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__3__scanAndGetValidDevices(dispatchReceiver:timeoutMillis:suspendHandler:)")));
+ (void)Skie_Suspend__40__getUserBaselinesDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver userId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__40__getUserBaselines(dispatchReceiver:userId:limit:offset:suspendHandler:)")));
+ (void)Skie_Suspend__41__getUserSessionsDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver userId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__41__getUserSessions(dispatchReceiver:userId:limit:offset:suspendHandler:)")));
+ (void)Skie_Suspend__42__initBaselineDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver req:(Zkbrain_parserBaselinePresignRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__42__initBaseline(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__43__initSessionDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver req:(Zkbrain_parserInitSessionRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__43__initSession(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__44__listDevicesDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver page:(int32_t)page pageSize:(int32_t)pageSize userId:(NSString * _Nullable)userId sn:(NSString * _Nullable)sn createTimeStart:(NSString * _Nullable)createTimeStart createTimeEnd:(NSString * _Nullable)createTimeEnd suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__44__listDevices(dispatchReceiver:page:pageSize:userId:sn:createTimeStart:createTimeEnd:suspendHandler:)")));
+ (void)Skie_Suspend__45__listSessionsDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver page:(int32_t)page pageSize:(int32_t)pageSize status:(Zkbrain_parserInt * _Nullable)status keyword:(NSString * _Nullable)keyword startTime:(NSString * _Nullable)startTime endTime:(NSString * _Nullable)endTime suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__45__listSessions(dispatchReceiver:page:pageSize:status:keyword:startTime:endTime:suspendHandler:)")));
+ (void)Skie_Suspend__46__loginDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__46__login(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__47__pollSessionUntilCompleteDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver sessionId:(NSString *)sessionId intervalMs:(int64_t)intervalMs maxWaitMs:(int64_t)maxWaitMs onProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__47__pollSessionUntilComplete(dispatchReceiver:sessionId:intervalMs:maxWaitMs:onProgress:suspendHandler:)")));
+ (void)Skie_Suspend__48__startSessionDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver sessionId:(NSString *)sessionId language:(NSString *)language suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__48__startSession(dispatchReceiver:sessionId:language:suspendHandler:)")));
+ (void)Skie_Suspend__49__submitBaselineDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver req:(Zkbrain_parserCreateBaselineRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__49__submitBaseline(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__4__changePasswordDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver currentPassword:(NSString *)currentPassword newPassword:(NSString *)newPassword suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__4__changePassword(dispatchReceiver:currentPassword:newPassword:suspendHandler:)")));
+ (void)Skie_Suspend__50__syncDevicesDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__50__syncDevices(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__51__updateDeviceDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver deviceId:(NSString *)deviceId device:(Zkbrain_parserDeviceRequest *)device suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__51__updateDevice(dispatchReceiver:deviceId:device:suspendHandler:)")));
+ (void)Skie_Suspend__52__updateDeviceDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver deviceId:(NSString *)deviceId device:(Zkbrain_parserDeviceResponseData *)device suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__52__updateDevice(dispatchReceiver:deviceId:device:suspendHandler:)")));
+ (void)Skie_Suspend__53__uploadToPresignedUrlDispatchReceiver:(Zkbrain_parserBrainscapeEnterpriseApiClient *)dispatchReceiver presignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo fileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes fileName:(NSString *)fileName onProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__53__uploadToPresignedUrl(dispatchReceiver:presignedInfo:fileBytes:fileName:onProgress:suspendHandler:)")));
+ (void)Skie_Suspend__54__addDeviceDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver device:(Zkbrain_parserDeviceRequest *)device suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__54__addDevice(dispatchReceiver:device:suspendHandler:)")));
+ (void)Skie_Suspend__55__changePasswordDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver currentPassword:(NSString *)currentPassword newPassword:(NSString *)newPassword suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__55__changePassword(dispatchReceiver:currentPassword:newPassword:suspendHandler:)")));
+ (void)Skie_Suspend__56__createBaselineDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver req:(Zkbrain_parserBaselineRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__56__createBaseline(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__57__ensureTokenDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__57__ensureToken(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__58__getAccountMeDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__58__getAccountMe(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__59__getBaselineDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver baselineId:(int64_t)baselineId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__59__getBaseline(dispatchReceiver:baselineId:suspendHandler:)")));
+ (void)Skie_Suspend__5__fetchCloudReportListDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver page:(int32_t)page pageSize:(int32_t)pageSize status:(Zkbrain_parserInt * _Nullable)status suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__5__fetchCloudReportList(dispatchReceiver:page:pageSize:status:suspendHandler:)")));
+ (void)Skie_Suspend__60__getDeviceDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver deviceId:(NSString *)deviceId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__60__getDevice(dispatchReceiver:deviceId:suspendHandler:)")));
+ (void)Skie_Suspend__61__getDeviceBySnDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver sn:(NSString *)sn suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__61__getDeviceBySn(dispatchReceiver:sn:suspendHandler:)")));
+ (void)Skie_Suspend__62__getDevicesByClientKeyDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver clientKey:(NSString *)clientKey suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__62__getDevicesByClientKey(dispatchReceiver:clientKey:suspendHandler:)")));
+ (void)Skie_Suspend__63__getDevicesByUserIdDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver userId:(NSString *)userId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__63__getDevicesByUserId(dispatchReceiver:userId:suspendHandler:)")));
+ (void)Skie_Suspend__64__getReportPresignDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver sessionId:(NSString *)sessionId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__64__getReportPresign(dispatchReceiver:sessionId:suspendHandler:)")));
+ (void)Skie_Suspend__65__getSessionDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver sessionId:(NSString *)sessionId isRetry:(BOOL)isRetry suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__65__getSession(dispatchReceiver:sessionId:isRetry:suspendHandler:)")));
+ (void)Skie_Suspend__66__getSessionsByUserIdDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver userId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__66__getSessionsByUserId(dispatchReceiver:userId:limit:offset:suspendHandler:)")));
+ (void)Skie_Suspend__67__getUserBaselineDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver userId:(NSString *)userId deviceModel:(NSString *)deviceModel sdkVersion:(NSString *)sdkVersion suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__67__getUserBaseline(dispatchReceiver:userId:deviceModel:sdkVersion:suspendHandler:)")));
+ (void)Skie_Suspend__68__getUserBaselineDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver baselineId:(int64_t)baselineId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__68__getUserBaseline(dispatchReceiver:baselineId:suspendHandler:)")));
+ (void)Skie_Suspend__69__getUserBaselinesDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver userId:(NSString *)userId limit:(int32_t)limit offset:(int32_t)offset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__69__getUserBaselines(dispatchReceiver:userId:limit:offset:suspendHandler:)")));
+ (void)Skie_Suspend__6__fetchReportHtmlDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver sessionId:(NSString *)sessionId lang:(NSString *)lang suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__6__fetchReportHtml(dispatchReceiver:sessionId:lang:suspendHandler:)")));
+ (void)Skie_Suspend__70__initBaselineDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver req:(Zkbrain_parserBaselinePresignRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__70__initBaseline(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__71__initSessionDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver req:(Zkbrain_parserInitSessionRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__71__initSession(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__72__listDevicesDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver page:(int32_t)page pageSize:(int32_t)pageSize userId:(NSString * _Nullable)userId sn:(NSString * _Nullable)sn createTimeStart:(NSString * _Nullable)createTimeStart createTimeEnd:(NSString * _Nullable)createTimeEnd suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__72__listDevices(dispatchReceiver:page:pageSize:userId:sn:createTimeStart:createTimeEnd:suspendHandler:)")));
+ (void)Skie_Suspend__73__listSessionsDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver page:(int32_t)page pageSize:(int32_t)pageSize status:(Zkbrain_parserInt * _Nullable)status keyword:(NSString * _Nullable)keyword startTime:(NSString * _Nullable)startTime endTime:(NSString * _Nullable)endTime suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__73__listSessions(dispatchReceiver:page:pageSize:status:keyword:startTime:endTime:suspendHandler:)")));
+ (void)Skie_Suspend__74__loginDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__74__login(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__75__loginMobileDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver req:(Zkbrain_parserMobileLoginRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__75__loginMobile(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__76__logoutMobileDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__76__logoutMobile(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__77__pollSessionUntilCompleteDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver sessionId:(NSString *)sessionId intervalMs:(int64_t)intervalMs maxWaitMs:(int64_t)maxWaitMs onProgress:(void (^ _Nullable)(Zkbrain_parserInt *, Zkbrain_parserInt *))onProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__77__pollSessionUntilComplete(dispatchReceiver:sessionId:intervalMs:maxWaitMs:onProgress:suspendHandler:)")));
+ (void)Skie_Suspend__78__registerMobileDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver req:(Zkbrain_parserMobileRegisterRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__78__registerMobile(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__79__startSessionDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver sessionId:(NSString *)sessionId language:(NSString *)language suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__79__startSession(dispatchReceiver:sessionId:language:suspendHandler:)")));
+ (void)Skie_Suspend__7__fetchSessionDetailDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver sessionId:(NSString *)sessionId suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__7__fetchSessionDetail(dispatchReceiver:sessionId:suspendHandler:)")));
+ (void)Skie_Suspend__80__submitBaselineDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver req:(Zkbrain_parserCreateBaselineRequest *)req suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__80__submitBaseline(dispatchReceiver:req:suspendHandler:)")));
+ (void)Skie_Suspend__81__syncDevicesDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__81__syncDevices(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__82__updateDeviceDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver deviceId:(NSString *)deviceId device:(Zkbrain_parserDeviceRequest *)device suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__82__updateDevice(dispatchReceiver:deviceId:device:suspendHandler:)")));
+ (void)Skie_Suspend__83__updateDeviceDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver deviceId:(NSString *)deviceId device:(Zkbrain_parserDeviceResponseData *)device suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__83__updateDevice(dispatchReceiver:deviceId:device:suspendHandler:)")));
+ (void)Skie_Suspend__84__updateProfileDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver name:(NSString *)name suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__84__updateProfile(dispatchReceiver:name:suspendHandler:)")));
+ (void)Skie_Suspend__85__uploadToPresignedUrlDispatchReceiver:(Zkbrain_parserBrainscapeApiClient *)dispatchReceiver presignedInfo:(Zkbrain_parserPresignedInfoData *)presignedInfo fileBytes:(Zkbrain_parserKotlinByteArray *)fileBytes fileName:(NSString *)fileName onProgress:(void (^ _Nullable)(Zkbrain_parserLong *, Zkbrain_parserLong *, Zkbrain_parserFloat *))onProgress suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__85__uploadToPresignedUrl(dispatchReceiver:presignedInfo:fileBytes:fileName:onProgress:suspendHandler:)")));
+ (void)Skie_Suspend__86__recordSampleDispatchReceiver:(Zkbrain_parserRecordQualityTracker *)dispatchReceiver timelineMs:(int64_t)timelineMs signal:(int32_t)signal suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__86__recordSample(dispatchReceiver:timelineMs:signal:suspendHandler:)")));
+ (void)Skie_Suspend__87__resetDispatchReceiver:(Zkbrain_parserRecordQualityTracker *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__87__reset(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__88__extractBaselineBundleDispatchReceiver:(Zkbrain_parserRecordStitchEngine *)dispatchReceiver sessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder sessionId:(NSString *)sessionId userId:(NSString *)userId sn:(NSString *)sn sampleRate:(int32_t)sampleRate taskDurationSecs:(int64_t)taskDurationSecs validation:(Zkbrain_parserRecordQualityValidationResult *)validation eventsSnapshot:(NSArray<Zkbrain_parserEventRecord *> *)eventsSnapshot suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__88__extractBaselineBundle(dispatchReceiver:sessionFolder:sessionId:userId:sn:sampleRate:taskDurationSecs:validation:eventsSnapshot:suspendHandler:)")));
+ (void)Skie_Suspend__89__prependAttachedBaselineToSessionDispatchReceiver:(Zkbrain_parserRecordStitchEngine *)dispatchReceiver sessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder sampleRate:(int32_t)sampleRate taskDurationSecs:(int64_t)taskDurationSecs validation:(Zkbrain_parserRecordQualityValidationResult *)validation eventsSnapshot:(NSArray<Zkbrain_parserEventRecord *> *)eventsSnapshot bundle:(Zkbrain_parserBaselineBundle *)bundle suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__89__prependAttachedBaselineToSession(dispatchReceiver:sessionFolder:sampleRate:taskDurationSecs:validation:eventsSnapshot:bundle:suspendHandler:)")));
+ (void)Skie_Suspend__8__finishRecordingDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver options:(Zkbrain_parserFinishRecordOptions * _Nullable)options suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__8__finishRecording(dispatchReceiver:options:suspendHandler:)")));
+ (void)Skie_Suspend__90__stitchBaselineToThreeTablesDispatchReceiver:(Zkbrain_parserRecordStitchEngine *)dispatchReceiver sessionFolder:(Zkbrain_parserKorlibs_io_vfsVfsFile *)sessionFolder sessionId:(NSString *)sessionId userId:(NSString *)userId sn:(NSString *)sn sampleRate:(int32_t)sampleRate currentScene:(NSString *)currentScene currentTaskType:(NSString *)currentTaskType taskDurationSecs:(int64_t)taskDurationSecs validation:(Zkbrain_parserRecordQualityValidationResult *)validation eventsSnapshot:(NSArray<Zkbrain_parserEventRecord *> *)eventsSnapshot reusedBaseline:(Zkbrain_parserBaselineBundle * _Nullable)reusedBaseline suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__90__stitchBaselineToThreeTables(dispatchReceiver:sessionFolder:sessionId:userId:sn:sampleRate:currentScene:currentTaskType:taskDurationSecs:validation:eventsSnapshot:reusedBaseline:suspendHandler:)")));
+ (void)Skie_Suspend__91__writeStandardEventsCsvDispatchReceiver:(Zkbrain_parserRecordStitchEngine *)dispatchReceiver eventsFile:(Zkbrain_parserKorlibs_io_vfsVfsFile *)eventsFile events:(NSArray<Zkbrain_parserEventRecord *> *)events suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__91__writeStandardEventsCsv(dispatchReceiver:eventsFile:events:suspendHandler:)")));
+ (void)Skie_Suspend__92__chmodDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver mode:(int32_t)mode suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__92__chmod(dispatchReceiver:mode:suspendHandler:)")));
+ (void)Skie_Suspend__93__copyToDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver target:(id<Zkbrain_parserKorlibs_io_streamAsyncOutputStream>)target suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__93__copyTo(dispatchReceiver:target:suspendHandler:)")));
+ (void)Skie_Suspend__94__copyToDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver target:(Zkbrain_parserKorlibs_io_vfsVfsFile *)target attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__94__copyTo(dispatchReceiver:target:attributes:suspendHandler:)")));
+ (void)Skie_Suspend__95__copyToRecursivelyDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver target:(Zkbrain_parserKorlibs_io_vfsVfsFile *)target attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes notify:(id<Zkbrain_parserKotlinSuspendFunction1>)notify suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__95__copyToRecursively(dispatchReceiver:target:attributes:notify:suspendHandler:)")));
+ (void)Skie_Suspend__96__deleteDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__96__delete(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__97__ensureParentsDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__97__ensureParents(dispatchReceiver:suspendHandler:)")));
+ (void)Skie_Suspend__98__execDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver cmdAndArgs:(NSArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env handler:(Zkbrain_parserKorlibs_io_vfsVfsProcessHandler *)handler suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__98__exec(dispatchReceiver:cmdAndArgs:env:handler:suspendHandler:)")));
+ (void)Skie_Suspend__99__execProcessDispatchReceiver:(Zkbrain_parserKorlibs_io_vfsVfsFile *)dispatchReceiver cmdAndArgs:(NSArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env captureError:(BOOL)captureError charset:(Zkbrain_parserKorlibs_stringCharset *)charset suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__99__execProcess(dispatchReceiver:cmdAndArgs:env:captureError:charset:suspendHandler:)")));
+ (void)Skie_Suspend__9__finishRecordingAndUploadDispatchReceiver:(Zkbrain_parserZKBrainRecordManager *)dispatchReceiver autoUpload:(BOOL)autoUpload startProcess:(BOOL)startProcess pollResult:(BOOL)pollResult targetZipPath:(NSString * _Nullable)targetZipPath suspendHandler:(Zkbrain_parserSkie_SuspendHandler *)suspendHandler __attribute__((swift_name("Skie_Suspend__9__finishRecordingAndUpload(dispatchReceiver:autoUpload:startProcess:pollResult:targetZipPath:suspendHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("__SkieTypeExportsKt")))
@interface Zkbrain_parser__SkieTypeExportsKt : Zkbrain_parserBase
+ (void)skieTypeExports_0P0:(Zkbrain_parserKotlinx_serialization_corePolymorphicKind *)p0 p1:(Zkbrain_parserKotlinx_serialization_corePolymorphicKindOPEN *)p1 p2:(Zkbrain_parserKotlinx_serialization_corePolymorphicKindSEALED *)p2 p3:(Zkbrain_parserKotlinx_serialization_corePrimitiveKind *)p3 p4:(Zkbrain_parserKotlinx_serialization_corePrimitiveKindBOOLEAN *)p4 p5:(Zkbrain_parserKotlinx_serialization_corePrimitiveKindBYTE *)p5 p6:(Zkbrain_parserKotlinx_serialization_corePrimitiveKindCHAR *)p6 p7:(Zkbrain_parserKotlinx_serialization_corePrimitiveKindDOUBLE *)p7 p8:(Zkbrain_parserKotlinx_serialization_corePrimitiveKindFLOAT *)p8 p9:(Zkbrain_parserKotlinx_serialization_corePrimitiveKindINT *)p9 p10:(Zkbrain_parserKotlinx_serialization_corePrimitiveKindLONG *)p10 p11:(Zkbrain_parserKotlinx_serialization_corePrimitiveKindSHORT *)p11 p12:(Zkbrain_parserKotlinx_serialization_corePrimitiveKindSTRING *)p12 p13:(Zkbrain_parserKotlinx_serialization_coreSerialKindCONTEXTUAL *)p13 p14:(Zkbrain_parserKotlinx_serialization_coreSerialKindENUM *)p14 p15:(Zkbrain_parserKotlinx_serialization_coreStructureKind *)p15 p16:(Zkbrain_parserKotlinx_serialization_coreStructureKindCLASS *)p16 p17:(Zkbrain_parserKotlinx_serialization_coreStructureKindLIST *)p17 p18:(Zkbrain_parserKotlinx_serialization_coreStructureKindMAP *)p18 p19:(Zkbrain_parserKotlinx_serialization_coreStructureKindOBJECT *)p19 p20:(Zkbrain_parserKotlinx_serialization_jsonJsonNull *)p20 p21:(Zkbrain_parserKotlinx_serialization_jsonJsonPrimitive *)p21 __attribute__((swift_name("skieTypeExports_0(p0:p1:p2:p3:p4:p5:p6:p7:p8:p9:p10:p11:p12:p13:p14:p15:p16:p17:p18:p19:p20:p21:)")));
@end

__attribute__((swift_name("KotlinRuntimeException")))
@interface Zkbrain_parserKotlinRuntimeException : Zkbrain_parserKotlinException
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (instancetype)initWithMessage:(NSString * _Nullable)message __attribute__((swift_name("init(message:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithCause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(cause:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithMessage:(NSString * _Nullable)message cause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(message:cause:)"))) __attribute__((objc_designated_initializer));
@end

__attribute__((swift_name("KotlinIllegalStateException")))
@interface Zkbrain_parserKotlinIllegalStateException : Zkbrain_parserKotlinRuntimeException
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (instancetype)initWithMessage:(NSString * _Nullable)message __attribute__((swift_name("init(message:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithCause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(cause:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithMessage:(NSString * _Nullable)message cause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(message:cause:)"))) __attribute__((objc_designated_initializer));
@end


/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
*/
__attribute__((swift_name("KotlinCancellationException")))
@interface Zkbrain_parserKotlinCancellationException : Zkbrain_parserKotlinIllegalStateException
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (instancetype)initWithMessage:(NSString * _Nullable)message __attribute__((swift_name("init(message:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithCause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(cause:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithMessage:(NSString * _Nullable)message cause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(message:cause:)"))) __attribute__((objc_designated_initializer));
@end

__attribute__((swift_name("Kotlinx_coroutines_coreRunnable")))
@protocol Zkbrain_parserKotlinx_coroutines_coreRunnable
@required
- (void)run __attribute__((swift_name("run()")));
@end


/**
 * Serialization strategy defines the serial form of a type [T], including its structural description,
 * declared by the [descriptor] and the actual serialization process, defined by the implementation
 * of the [serialize] method.
 *
 * [serialize] method takes an instance of [T] and transforms it into its serial form (a sequence of primitives),
 * calling the corresponding [Encoder] methods.
 *
 * A serial form of the type is a transformation of the concrete instance into a sequence of primitive values
 * and vice versa. The serial form is not required to completely mimic the structure of the class, for example,
 * a specific implementation may represent multiple integer values as a single string, omit or add some
 * values that are present in the type, but not in the instance.
 *
 * For a more detailed explanation of the serialization process, please refer to [KSerializer] documentation.
 */
__attribute__((swift_name("Kotlinx_serialization_coreSerializationStrategy")))
@protocol Zkbrain_parserKotlinx_serialization_coreSerializationStrategy
@required

/**
 * Serializes the [value] of type [T] using the format that is represented by the given [encoder].
 * [serialize] method is format-agnostic and operates with a high-level structured [Encoder] API.
 * Throws [SerializationException] if value cannot be serialized.
 *
 * Example of serialize method:
 * ```
 * class MyData(int: Int, stringList: List<String>, alwaysZero: Long)
 *
 * fun serialize(encoder: Encoder, value: MyData): Unit = encoder.encodeStructure(descriptor) {
 *     // encodeStructure encodes beginning and end of the structure
 *     // encode 'int' property as Int
 *     encodeIntElement(descriptor, index = 0, value.int)
 *     // encode 'stringList' property as List<String>
 *     encodeSerializableElement(descriptor, index = 1, serializer<List<String>>, value.stringList)
 *     // don't encode 'alwaysZero' property because we decided to do so
 * } // end of the structure
 * ```
 *
 * @throws SerializationException in case of any serialization-specific error
 * @throws IllegalArgumentException if the supplied input does not comply encoder's specification
 * @see KSerializer for additional information about general contracts and exception specifics
 */
- (void)serializeEncoder:(id<Zkbrain_parserKotlinx_serialization_coreEncoder>)encoder value:(id _Nullable)value __attribute__((swift_name("serialize(encoder:value:)")));

/**
 * Describes the structure of the serializable representation of [T], produced
 * by this serializer.
 */
@property (readonly) id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor> descriptor __attribute__((swift_name("descriptor")));
@end


/**
 * Deserialization strategy defines the serial form of a type [T], including its structural description,
 * declared by the [descriptor] and the actual deserialization process, defined by the implementation
 * of the [deserialize] method.
 *
 * [deserialize] method takes an instance of [Decoder], and, knowing the serial form of the [T],
 * invokes primitive retrieval methods on the decoder and then transforms the received primitives
 * to an instance of [T].
 *
 * A serial form of the type is a transformation of the concrete instance into a sequence of primitive values
 * and vice versa. The serial form is not required to completely mimic the structure of the class, for example,
 * a specific implementation may represent multiple integer values as a single string, omit or add some
 * values that are present in the type, but not in the instance.
 *
 * For a more detailed explanation of the serialization process, please refer to [KSerializer] documentation.
 */
__attribute__((swift_name("Kotlinx_serialization_coreDeserializationStrategy")))
@protocol Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy
@required

/**
 * Deserializes the value of type [T] using the format that is represented by the given [decoder].
 * [deserialize] method is format-agnostic and operates with a high-level structured [Decoder] API.
 * As long as most of the formats imply an arbitrary order of properties, deserializer should be able
 * to decode these properties in an arbitrary order and in a format-agnostic way.
 * For that purposes, [CompositeDecoder.decodeElementIndex]-based loop is used: decoder firstly
 * signals property at which index it is ready to decode and then expects caller to decode
 * property with the given index.
 *
 * Throws [SerializationException] if value cannot be deserialized.
 *
 * Example of deserialize method:
 * ```
 * class MyData(int: Int, stringList: List<String>, alwaysZero: Long)
 *
 * fun deserialize(decoder: Decoder): MyData = decoder.decodeStructure(descriptor) {
 *     // decodeStructure decodes beginning and end of the structure
 *     var int: Int? = null
 *     var list: List<String>? = null
 *     loop@ while (true) {
 *         when (val index = decodeElementIndex(descriptor)) {
 *             DECODE_DONE -> break@loop
 *             0 -> {
 *                 // Decode 'int' property as Int
 *                 int = decodeIntElement(descriptor, index = 0)
 *             }
 *             1 -> {
 *                 // Decode 'stringList' property as List<String>
 *                 list = decodeSerializableElement(descriptor, index = 1, serializer<List<String>>())
 *             }
 *             else -> throw SerializationException("Unexpected index $index")
 *         }
 *      }
 *     if (int == null || list == null) throwMissingFieldException()
 *     // Always use 0 as a value for alwaysZero property because we decided to do so.
 *     return MyData(int, list, alwaysZero = 0L)
 * }
 * ```
 *
 * @throws MissingFieldException if non-optional fields were not found during deserialization
 * @throws SerializationException in case of any deserialization-specific error
 * @throws IllegalArgumentException if the decoded input is not a valid instance of [T]
 * @see KSerializer for additional information about general contracts and exception specifics
 */
- (id _Nullable)deserializeDecoder:(id<Zkbrain_parserKotlinx_serialization_coreDecoder>)decoder __attribute__((swift_name("deserialize(decoder:)")));

/**
 * Describes the structure of the serializable representation of [T], that current
 * deserializer is able to deserialize.
 */
@property (readonly) id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor> descriptor __attribute__((swift_name("descriptor")));
@end


/**
 * KSerializer is responsible for the representation of a serial form of a type [T]
 * in terms of [encoders][Encoder] and [decoders][Decoder] and for constructing and deconstructing [T]
 * from/to a sequence of encoding primitives. For classes marked with [@Serializable][Serializable], can be
 * obtained from generated companion extension `.serializer()` or from [serializer<T>()][serializer] function.
 *
 * Serialization is decoupled from the encoding process to make it completely format-agnostic.
 * Serialization represents a type as its serial form and is abstracted from the actual
 * format (whether its JSON, ProtoBuf or a hashing) and unaware of the underlying storage
 * (whether it is a string builder, byte array or a network socket), while
 * encoding/decoding is abstracted from a particular type and its serial form and is responsible
 * for transforming primitives ("here in an int property 'foo'" call from a serializer) into a particular
 * format-specific representation ("for a given int, append a property name in quotation marks,
 * then append a colon, then append an actual value" for JSON) and how to retrieve a primitive
 * ("give me an int that is 'foo' property") from the underlying representation ("expect the next string to be 'foo',
 * parse it, then parse colon, then parse a string until the next comma as an int and return it).
 *
 * Serial form consists of a structural description, declared by the [descriptor] and
 * actual serialization and deserialization processes, defined by the corresponding
 * [serialize] and [deserialize] methods implementation.
 *
 * Structural description specifies how the [T] is represented in the serial form:
 * its [kind][SerialKind] (e.g. whether it is represented as a primitive, a list or a class),
 * its [elements][SerialDescriptor.elementNames] and their [positional names][SerialDescriptor.getElementName].
 *
 * Serialization process is defined as a sequence of calls to an [Encoder], and transforms a type [T]
 * into a stream of format-agnostic primitives that represent [T], such as "here is an int, here is a double
 * and here is another nested object". It can be demonstrated by the example:
 * ```
 * class MyData(int: Int, stringList: List<String>, alwaysZero: Long)
 *
 * // .. serialize method of a corresponding serializer
 * fun serialize(encoder: Encoder, value: MyData): Unit = encoder.encodeStructure(descriptor) {
 *     // encodeStructure encodes beginning and end of the structure
 *     // encode 'int' property as Int
 *     encodeIntElement(descriptor, index = 0, value.int)
 *     // encode 'stringList' property as List<String>
 *     encodeSerializableElement(descriptor, index = 1, serializer<List<String>>, value.stringList)
 *     // don't encode 'alwaysZero' property because we decided to do so
 * } // end of the structure
 * ```
 *
 * Deserialization process is symmetric and uses [Decoder].
 *
 * ### Exception types for `KSerializer` implementation
 *
 * Implementations of [serialize] and [deserialize] methods are allowed to throw
 * any subtype of [IllegalArgumentException] in order to indicate serialization
 * and deserialization errors.
 *
 * For serializer implementations, it is recommended to throw subclasses of [SerializationException] for
 * any serialization-specific errors related to invalid or unsupported format of the data
 * and [IllegalStateException] for errors during validation of the data.
 */
__attribute__((swift_name("Kotlinx_serialization_coreKSerializer")))
@protocol Zkbrain_parserKotlinx_serialization_coreKSerializer <Zkbrain_parserKotlinx_serialization_coreSerializationStrategy, Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy>
@required
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinPair")))
@interface Zkbrain_parserKotlinPair<__covariant A, __covariant B> : Zkbrain_parserBase
@property (readonly) A _Nullable first __attribute__((swift_name("first")));
@property (readonly) B _Nullable second __attribute__((swift_name("second")));
- (instancetype)initWithFirst:(A _Nullable)first second:(B _Nullable)second __attribute__((swift_name("init(first:second:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserKotlinPair<A, B> *)doCopyFirst:(A _Nullable)first second:(B _Nullable)second __attribute__((swift_name("doCopy(first:second:)")));
- (BOOL)equalsOther:(id _Nullable)other __attribute__((swift_name("equals(other:)")));
- (int32_t)hashCode __attribute__((swift_name("hashCode()")));
- (NSString *)toString __attribute__((swift_name("toString()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinArray")))
@interface Zkbrain_parserKotlinArray<T> : Zkbrain_parserBase
@property (readonly) int32_t size __attribute__((swift_name("size")));
+ (instancetype)arrayWithSize:(int32_t)size init:(T _Nullable (^)(Zkbrain_parserInt *))init __attribute__((swift_name("init(size:init:)")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (T _Nullable)getIndex:(int32_t)index __attribute__((swift_name("get(index:)")));
- (id<Zkbrain_parserKotlinIterator>)iterator __attribute__((swift_name("iterator()")));
- (void)setIndex:(int32_t)index value:(T _Nullable)value __attribute__((swift_name("set(index:value:)")));
@end


/**
 * Class representing single JSON element.
 * Can be [JsonPrimitive], [JsonArray] or [JsonObject].
 *
 * [JsonElement.toString] properly prints JSON tree as valid JSON, taking into account quoted values and primitives.
 * Whole hierarchy is serializable, but only when used with [Json] as [JsonElement] is purely JSON-specific structure
 * which has a meaningful schemaless semantics only for JSON.
 *
 * The whole hierarchy is [serializable][Serializable] only by [Json] format.
 *
 * @note annotations
 *   kotlinx.serialization.Serializable(with=NormalClass(value=kotlinx/serialization/json/JsonElementSerializer))
*/
__attribute__((swift_name("Kotlinx_serialization_jsonJsonElement")))
@interface Zkbrain_parserKotlinx_serialization_jsonJsonElement : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserKotlinx_serialization_jsonJsonElementCompanion *companion __attribute__((swift_name("companion")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinEnumCompanion")))
@interface Zkbrain_parserKotlinEnumCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserKotlinEnumCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
@end

__attribute__((swift_name("OkioCloseable")))
@protocol Zkbrain_parserOkioCloseable
@required

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)closeAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("close()")));
@end

__attribute__((swift_name("OkioFileSystem")))
@interface Zkbrain_parserOkioFileSystem : Zkbrain_parserBase <Zkbrain_parserOkioCloseable>
@property (class, readonly, getter=companion) Zkbrain_parserOkioFileSystemCompanion *companion __attribute__((swift_name("companion")));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (id<Zkbrain_parserOkioSink> _Nullable)appendingSinkFile:(Zkbrain_parserOkioPath *)file mustExist:(BOOL)mustExist error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("appendingSink(file:mustExist:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)atomicMoveSource:(Zkbrain_parserOkioPath *)source target:(Zkbrain_parserOkioPath *)target error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("atomicMove(source:target:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (Zkbrain_parserOkioPath * _Nullable)canonicalizePath:(Zkbrain_parserOkioPath *)path error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("canonicalize(path:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)closeAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("close()")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)doCopySource:(Zkbrain_parserOkioPath *)source target:(Zkbrain_parserOkioPath *)target error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("doCopy(source:target:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)createDirectoriesDir:(Zkbrain_parserOkioPath *)dir mustCreate:(BOOL)mustCreate error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("createDirectories(dir:mustCreate:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)createDirectoryDir:(Zkbrain_parserOkioPath *)dir mustCreate:(BOOL)mustCreate error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("createDirectory(dir:mustCreate:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)createSymlinkSource:(Zkbrain_parserOkioPath *)source target:(Zkbrain_parserOkioPath *)target error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("createSymlink(source:target:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)deletePath:(Zkbrain_parserOkioPath *)path mustExist:(BOOL)mustExist error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("delete(path:mustExist:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)deleteRecursivelyFileOrDirectory:(Zkbrain_parserOkioPath *)fileOrDirectory mustExist:(BOOL)mustExist error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("deleteRecursively(fileOrDirectory:mustExist:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)existsPath:(Zkbrain_parserOkioPath *)path error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("exists(path:)"))) __attribute__((swift_error(nonnull_error)));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (NSArray<Zkbrain_parserOkioPath *> * _Nullable)listDir:(Zkbrain_parserOkioPath *)dir error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("list(dir:)")));
- (NSArray<Zkbrain_parserOkioPath *> * _Nullable)listOrNullDir:(Zkbrain_parserOkioPath *)dir __attribute__((swift_name("listOrNull(dir:)")));
- (id<Zkbrain_parserKotlinSequence>)listRecursivelyDir:(Zkbrain_parserOkioPath *)dir followSymlinks:(BOOL)followSymlinks __attribute__((swift_name("listRecursively(dir:followSymlinks:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (Zkbrain_parserOkioFileMetadata * _Nullable)metadataPath:(Zkbrain_parserOkioPath *)path error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("metadata(path:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (Zkbrain_parserOkioFileMetadata * _Nullable)metadataOrNullPath:(Zkbrain_parserOkioPath *)path error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("metadataOrNull(path:)"))) __attribute__((swift_error(nonnull_error)));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (Zkbrain_parserOkioFileHandle * _Nullable)openReadOnlyFile:(Zkbrain_parserOkioPath *)file error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("openReadOnly(file:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (Zkbrain_parserOkioFileHandle * _Nullable)openReadWriteFile:(Zkbrain_parserOkioPath *)file mustCreate:(BOOL)mustCreate mustExist:(BOOL)mustExist error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("openReadWrite(file:mustCreate:mustExist:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (id _Nullable)readFile:(Zkbrain_parserOkioPath *)file error:(NSError * _Nullable * _Nullable)error readerAction:(id _Nullable (^)(id<Zkbrain_parserOkioBufferedSource>))readerAction __attribute__((swift_name("read(file:readerAction:)"))) __attribute__((swift_error(nonnull_error)));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (id<Zkbrain_parserOkioSink> _Nullable)sinkFile:(Zkbrain_parserOkioPath *)file mustCreate:(BOOL)mustCreate error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("sink(file:mustCreate:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (id<Zkbrain_parserOkioSource> _Nullable)sourceFile:(Zkbrain_parserOkioPath *)file error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("source(file:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (id _Nullable)writeFile:(Zkbrain_parserOkioPath *)file mustCreate:(BOOL)mustCreate error:(NSError * _Nullable * _Nullable)error writerAction:(id _Nullable (^)(id<Zkbrain_parserOkioBufferedSink>))writerAction __attribute__((swift_name("write(file:mustCreate:writerAction:)"))) __attribute__((swift_error(nonnull_error)));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kermit_coreSeverity")))
@interface Zkbrain_parserKermit_coreSeverity : Zkbrain_parserKotlinEnum<Zkbrain_parserKermit_coreSeverity *>
@property (class, readonly) Zkbrain_parserKermit_coreSeverity *verbose __attribute__((swift_name("verbose")));
@property (class, readonly) Zkbrain_parserKermit_coreSeverity *debug __attribute__((swift_name("debug")));
@property (class, readonly) Zkbrain_parserKermit_coreSeverity *info __attribute__((swift_name("info")));
@property (class, readonly) Zkbrain_parserKermit_coreSeverity *warn __attribute__((swift_name("warn")));
@property (class, readonly) Zkbrain_parserKermit_coreSeverity *error __attribute__((swift_name("error")));
@property (class, readonly) Zkbrain_parserKermit_coreSeverity *assert __attribute__((swift_name("assert")));
@property (class, readonly) NSArray<Zkbrain_parserKermit_coreSeverity *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserKermit_coreSeverity *> *)values __attribute__((swift_name("values()")));
@end

__attribute__((swift_name("Korlibs_io_vfsPath")))
@protocol Zkbrain_parserKorlibs_io_vfsPath
@required
@property (readonly) id pathInfo __attribute__((swift_name("pathInfo")));
@end

__attribute__((swift_name("Korlibs_io_vfsVfsNamed")))
@interface Zkbrain_parserKorlibs_io_vfsVfsNamed : Zkbrain_parserBase <Zkbrain_parserKorlibs_io_vfsPath>
@property (readonly) id pathInfo __attribute__((swift_name("pathInfo")));
- (instancetype)initWithPathInfo:(id)pathInfo __attribute__((swift_name("init(pathInfo:)"))) __attribute__((objc_designated_initializer));
@end

__attribute__((swift_name("Korlibs_io_streamAsyncInputOpenable")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncInputOpenable
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)openReadWithCompletionHandler:(void (^)(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream> _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("openRead(completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_datastructure_coreExtra")))
@protocol Zkbrain_parserKorlibs_datastructure_coreExtra
@required
@property Zkbrain_parserMutableDictionary<NSString *, id> * _Nullable extra __attribute__((swift_name("extra")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Korlibs_io_vfsVfsFile")))
@interface Zkbrain_parserKorlibs_io_vfsVfsFile : Zkbrain_parserKorlibs_io_vfsVfsNamed <Zkbrain_parserKorlibs_io_streamAsyncInputOpenable, Zkbrain_parserKorlibs_datastructure_coreExtra>
@property (readonly) NSString *absolutePath __attribute__((swift_name("absolutePath")));
@property (readonly) id absolutePathInfo __attribute__((swift_name("absolutePathInfo")));
@property Zkbrain_parserKorlibs_io_vfsVfsStat * _Nullable cachedStat __attribute__((swift_name("cachedStat")));
@property Zkbrain_parserMutableDictionary<NSString *, id> * _Nullable extra __attribute__((swift_name("extra")));
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfsFile *parent __attribute__((swift_name("parent")));
@property (readonly) NSString *path __attribute__((swift_name("path")));
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfsFile *root __attribute__((swift_name("root")));
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfs *vfs __attribute__((swift_name("vfs")));
- (instancetype)initWithVfs:(Zkbrain_parserKorlibs_io_vfsVfs *)vfs path:(NSString *)path __attribute__((swift_name("init(vfs:path:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithPathInfo:(id)pathInfo __attribute__((swift_name("init(pathInfo:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
- (Zkbrain_parserKorlibs_io_vfsVfsFile *)appendExtensionExt:(NSString *)ext __attribute__((swift_name("appendExtension(ext:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)chmodMode:(int32_t)mode completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("chmod(mode:completionHandler:)")));
- (Zkbrain_parserKorlibs_io_vfsVfsFile *)doCopyVfs:(Zkbrain_parserKorlibs_io_vfsVfs *)vfs path:(NSString *)path __attribute__((swift_name("doCopy(vfs:path:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doCopyToTarget:(id<Zkbrain_parserKorlibs_io_streamAsyncOutputStream>)target completionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("doCopyTo(target:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doCopyToTarget:(Zkbrain_parserKorlibs_io_vfsVfsFile *)target attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("doCopyTo(target:attributes:completionHandler:)")));

/**
 * Copies this [VfsFile] into the [target] VfsFile.
 *
 * If this node is a file, the content will be copied.
 * If the node is a directory, a tree structure with the same content will be created in the target destination.
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)doCopyToRecursivelyTarget:(Zkbrain_parserKorlibs_io_vfsVfsFile *)target attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes notify:(id<Zkbrain_parserKotlinSuspendFunction1>)notify completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("doCopyToRecursively(target:attributes:notify:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)deleteWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("delete(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)ensureParentsWithCompletionHandler:(void (^)(Zkbrain_parserKorlibs_io_vfsVfsFile * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("ensureParents(completionHandler:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)execCmdAndArgs:(NSArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env handler:(Zkbrain_parserKorlibs_io_vfsVfsProcessHandler *)handler completionHandler:(void (^)(Zkbrain_parserInt * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("exec(cmdAndArgs:env:handler:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)execProcessCmdAndArgs:(Zkbrain_parserKotlinArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env captureError:(BOOL)captureError charset:(Zkbrain_parserKorlibs_stringCharset *)charset completionHandler:(void (^)(Zkbrain_parserKorlibs_io_vfsVfsFileProcessResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("execProcess(cmdAndArgs:env:captureError:charset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)execProcessCmdAndArgs:(NSArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env captureError:(BOOL)captureError charset:(Zkbrain_parserKorlibs_stringCharset *)charset completionHandler_:(void (^)(Zkbrain_parserKorlibs_io_vfsVfsFileProcessResult * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("execProcess(cmdAndArgs:env:captureError:charset:completionHandler_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)execToStringCmdAndArgs:(Zkbrain_parserKotlinArray<NSString *> *)cmdAndArgs charset:(Zkbrain_parserKorlibs_stringCharset *)charset completionHandler:(void (^)(NSString * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("execToString(cmdAndArgs:charset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)execToStringCmdAndArgs:(NSArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env charset:(Zkbrain_parserKorlibs_stringCharset *)charset captureError:(BOOL)captureError throwOnError:(BOOL)throwOnError completionHandler:(void (^)(NSString * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("execToString(cmdAndArgs:env:charset:captureError:throwOnError:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)existsWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("exists(completionHandler:)")));
- (Zkbrain_parserKorlibs_io_vfsVfsFile *)getPath:(NSString *)path __attribute__((swift_name("get(path:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getAttributeWithCompletionHandler:(void (^)(id<Zkbrain_parserKorlibs_io_vfsVfsAttribute> _Nullable_result, NSError * _Nullable))completionHandler __attribute__((swift_name("getAttribute(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getAttributesWithCompletionHandler:(void (^)(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getAttributes(completionHandler:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)isCaseSensitiveWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("isCaseSensitive(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)isDirectoryWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("isDirectory(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)isFileWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("isFile(completionHandler:)")));
- (Zkbrain_parserKorlibs_io_vfsVfsFile *)jail __attribute__((swift_name("jail()")));
- (Zkbrain_parserKorlibs_io_vfsVfsFile *)jailParent __attribute__((swift_name("jailParent()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listWithCompletionHandler:(void (^)(id<Zkbrain_parserKotlinx_coroutines_coreFlow> _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("list(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listNamesWithCompletionHandler:(void (^)(NSArray<NSString *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listNames(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listRecursiveFilter:(Zkbrain_parserBoolean *(^)(Zkbrain_parserKorlibs_io_vfsVfsFile *))filter completionHandler:(void (^)(id<Zkbrain_parserKotlinx_coroutines_coreFlow> _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listRecursive(filter:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listRecursiveSimpleFilter:(Zkbrain_parserBoolean *(^)(Zkbrain_parserKorlibs_io_vfsVfsFile *))filter completionHandler:(void (^)(NSArray<Zkbrain_parserKorlibs_io_vfsVfsFile *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listRecursiveSimple(filter:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listSimpleWithCompletionHandler:(void (^)(NSArray<Zkbrain_parserKorlibs_io_vfsVfsFile *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listSimple(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)mkdirAttributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("mkdir(attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)mkdirAttributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler_:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("mkdir(attributes:completionHandler_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)mkdirsAttributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("mkdirs(attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)mkdirsAttributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler_:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("mkdirs(attributes:completionHandler_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)openMode:(Zkbrain_parserKorlibs_io_vfsVfsOpenMode *)mode completionHandler:(void (^)(Zkbrain_parserKorlibs_io_streamAsyncStream * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("open(mode:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)openInputStreamWithCompletionHandler:(void (^)(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream> _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("openInputStream(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)openReadWithCompletionHandler:(void (^)(Zkbrain_parserKorlibs_io_streamAsyncStream * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("openRead(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)openUseMode:(Zkbrain_parserKorlibs_io_vfsVfsOpenMode *)mode callback:(id _Nullable (^)(Zkbrain_parserKorlibs_io_streamAsyncStream *))callback completionHandler:(void (^)(id _Nullable_result, NSError * _Nullable))completionHandler __attribute__((swift_name("openUse(mode:callback:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)openUseItMode:(Zkbrain_parserKorlibs_io_vfsVfsOpenMode *)mode callback:(id _Nullable (^)(Zkbrain_parserKorlibs_io_streamAsyncStream *))callback completionHandler:(void (^)(id _Nullable_result, NSError * _Nullable))completionHandler __attribute__((swift_name("openUseIt(mode:callback:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)passthruCmdAndArgs:(Zkbrain_parserKotlinArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env charset:(Zkbrain_parserKorlibs_stringCharset *)charset completionHandler:(void (^)(Zkbrain_parserInt * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("passthru(cmdAndArgs:env:charset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)passthruCmdAndArgs:(NSArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env charset:(Zkbrain_parserKorlibs_stringCharset *)charset completionHandler_:(void (^)(Zkbrain_parserInt * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("passthru(cmdAndArgs:env:charset:completionHandler_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)putContent:(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream>)content attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("put(content:attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)putContent:(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream>)content attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler_:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("put(content:attributes:completionHandler_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readWithCompletionHandler:(void (^)(Zkbrain_parserKotlinByteArray * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("read(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readAllWithCompletionHandler:(void (^)(Zkbrain_parserKotlinByteArray * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("readAll(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readBytesWithCompletionHandler:(void (^)(Zkbrain_parserKotlinByteArray * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("readBytes(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readChunkOffset:(int64_t)offset size:(int32_t)size completionHandler:(void (^)(Zkbrain_parserKotlinByteArray * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("readChunk(offset:size:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readLinesCharset:(Zkbrain_parserKorlibs_stringCharset *)charset completionHandler:(void (^)(id<Zkbrain_parserKotlinSequence> _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("readLines(charset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readRangeBytesRange:(Zkbrain_parserKotlinIntRange *)range completionHandler:(void (^)(Zkbrain_parserKotlinByteArray * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("readRangeBytes(range:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readRangeBytesRange:(Zkbrain_parserKotlinLongRange *)range completionHandler_:(void (^)(Zkbrain_parserKotlinByteArray * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("readRangeBytes(range:completionHandler_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readStringCharset:(Zkbrain_parserKorlibs_stringCharset *)charset completionHandler:(void (^)(NSString * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("readString(charset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)redirectedPathRedirector:(id<Zkbrain_parserKotlinSuspendFunction2>)pathRedirector completionHandler:(void (^)(Zkbrain_parserKorlibs_io_vfsVfsFile * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("redirected(pathRedirector:completionHandler:)")));
- (NSString * _Nullable)relativePathToRelative:(Zkbrain_parserKorlibs_io_vfsVfsFile *)relative __attribute__((swift_name("relativePathTo(relative:)")));

/** Renames the file determined by this plus [src] to this plus [dst]
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)renameSrc:(NSString *)src dst:(NSString *)dst completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("rename(src:dst:completionHandler:)")));

/** Renames this file into the [dstPath] relative to the root of this [vfs]
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)renameToDstPath:(NSString *)dstPath completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("renameTo(dstPath:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)setAttributesAttributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("setAttributes(attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)setAttributesAttributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler_:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("setAttributes(attributes:completionHandler_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)setSizeSize:(int64_t)size completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("setSize(size:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)sizeWithCompletionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("size(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)statWithCompletionHandler:(void (^)(Zkbrain_parserKorlibs_io_vfsVfsStat * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("stat(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)takeIfExistsWithCompletionHandler:(void (^)(Zkbrain_parserKorlibs_io_vfsVfsFile * _Nullable_result, NSError * _Nullable))completionHandler __attribute__((swift_name("takeIfExists(completionHandler:)")));
- (NSString *)description __attribute__((swift_name("description()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)touchTime:(double)time atime:(double)atime completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("touch(time:atime:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)watchHandler:(id<Zkbrain_parserKotlinSuspendFunction1>)handler completionHandler:(void (^)(id<Zkbrain_parserKotlinAutoCloseable> _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("watch(handler:completionHandler:)")));
- (Zkbrain_parserKorlibs_io_vfsVfsFile *)withCompoundExtensionExt:(NSString *)ext __attribute__((swift_name("withCompoundExtension(ext:)")));
- (Zkbrain_parserKorlibs_io_vfsVfsFile *)withExtensionExt:(NSString *)ext __attribute__((swift_name("withExtension(ext:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeData:(Zkbrain_parserKotlinByteArray *)data attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("write(data:attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeBytesData:(Zkbrain_parserKotlinByteArray *)data attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("writeBytes(data:attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeChunkData:(Zkbrain_parserKotlinByteArray *)data offset:(int64_t)offset resize:(BOOL)resize completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("writeChunk(data:offset:resize:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeFileFile:(Zkbrain_parserKorlibs_io_vfsVfsFile *)file attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("writeFile(file:attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeLinesLines:(id)lines charset:(Zkbrain_parserKorlibs_stringCharset *)charset completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("writeLines(lines:charset:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeStreamSrc:(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream>)src attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes autoClose:(BOOL)autoClose completionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("writeStream(src:attributes:autoClose:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeStringData:(NSString *)data attributes:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes charset:(Zkbrain_parserKorlibs_stringCharset *)charset completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("writeString(data:attributes:charset:completionHandler:)")));
@end

__attribute__((swift_name("Kotlinx_coroutines_coreCoroutineScope")))
@protocol Zkbrain_parserKotlinx_coroutines_coreCoroutineScope
@required
@property (readonly) id<Zkbrain_parserKotlinCoroutineContext> coroutineContext __attribute__((swift_name("coroutineContext")));
@end


/**
 * Represents an instance of a serialization format
 * that can interact with [KSerializer] and is a supertype of all entry points for a serialization.
 * It does not impose any restrictions on a serialized form or underlying storage, neither it exposes them.
 *
 * Concrete data types and API for user-interaction are responsibility of a concrete subclass or subinterface,
 * for example [StringFormat], [BinaryFormat] or `Json`.
 *
 * Typically, formats have their specific [Encoder] and [Decoder] implementations
 * as private classes and do not expose them.
 *
 * ### Exception types for `SerialFormat` implementation
 *
 * Methods responsible for format-specific encoding and decoding are allowed to throw
 * any subtype of [IllegalArgumentException] in order to indicate serialization
 * and deserialization errors. It is recommended to throw subtypes of [SerializationException]
 * for encoder and decoder specific errors and [IllegalArgumentException] for input
 * and output validation-specific errors.
 *
 * For formats
 *
 * ### Not stable for inheritance
 *
 * `SerialFormat` interface is not stable for inheritance in 3rd party libraries, as new methods
 * might be added to this interface or contracts of the existing methods can be changed.
 *
 * It is safe to operate with instances of `SerialFormat` and call its methods.
 */
__attribute__((swift_name("Kotlinx_serialization_coreSerialFormat")))
@protocol Zkbrain_parserKotlinx_serialization_coreSerialFormat
@required

/**
 * Contains all serializers registered by format user for [Contextual] and [Polymorphic] serialization.
 *
 * The same module should be exposed in the format's [Encoder] and [Decoder].
 */
@property (readonly) Zkbrain_parserKotlinx_serialization_coreSerializersModule *serializersModule __attribute__((swift_name("serializersModule")));
@end


/**
 * [SerialFormat] that allows conversions to and from [String] via [encodeToString] and [decodeFromString] methods.
 *
 * ### Not stable for inheritance
 *
 * `StringFormat` interface is not stable for inheritance in 3rd party libraries, as new methods
 * might be added to this interface or contracts of the existing methods can be changed.
 *
 * It is safe to operate with instances of `StringFormat` and call its methods.
 */
__attribute__((swift_name("Kotlinx_serialization_coreStringFormat")))
@protocol Zkbrain_parserKotlinx_serialization_coreStringFormat <Zkbrain_parserKotlinx_serialization_coreSerialFormat>
@required

/**
 * Decodes and deserializes the given [string] to the value of type [T] using the given [deserializer].
 *
 * @throws SerializationException in case of any decoding-specific error
 * @throws IllegalArgumentException if the decoded input is not a valid instance of [T]
 */
- (id _Nullable)decodeFromStringDeserializer:(id<Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy>)deserializer string:(NSString *)string __attribute__((swift_name("decodeFromString(deserializer:string:)")));

/**
 * Serializes and encodes the given [value] to string using the given [serializer].
 *
 * @throws SerializationException in case of any encoding-specific error
 * @throws IllegalArgumentException if the encoded input does not comply format's specification
 */
- (NSString *)encodeToStringSerializer:(id<Zkbrain_parserKotlinx_serialization_coreSerializationStrategy>)serializer value:(id _Nullable)value __attribute__((swift_name("encodeToString(serializer:value:)")));
@end


/**
 * The main entry point to work with JSON serialization.
 * It is typically used by constructing an application-specific instance, with configured JSON-specific behaviour
 * and, if necessary, registered in [SerializersModule] custom serializers.
 * `Json` instance can be configured in its `Json {}` factory function using [JsonBuilder].
 * For demonstration purposes or trivial usages, Json [companion][Json.Default] can be used instead.
 *
 * Then constructed instance can be used either as regular [SerialFormat] or [StringFormat]
 * or for converting objects to [JsonElement] back and forth.
 *
 * This is the only serial format which has the first-class [JsonElement] support.
 * Any serializable class can be serialized to or from [JsonElement] with [Json.decodeFromJsonElement] and [Json.encodeToJsonElement] respectively or
 * serialize properties of [JsonElement] type.
 *
 * Example of usage:
 * ```
 * @Serializable
 * data class Data(val id: Int, val data: String, val extensions: JsonElement)
 *
 * val json = Json { ignoreUnknownKeys = true }
 * val instance = Data(42, "some data", buildJsonObject { put("key", "value") })
 *
 * // Plain Json usage: returns '{"id": 42, "some data", "extensions": {"key": "value" } }'
 * val jsonString: String = json.encodeToString(instance)
 *
 * // JsonElement serialization, specific for JSON format
 * val jsonElement: JsonElement = json.encodeToJsonElement(instance)
 *
 * // Deserialize from string
 * val deserialized: Data = json.decodeFromString<Data>(jsonString)
 *
 * // Deserialize from json element, JSON-specific
 * val deserializedFromElement: Data = json.decodeFromJsonElement<Data>(jsonElement)
 *
 *  // Deserialize from string to JSON tree, JSON-specific
 * val deserializedElement: JsonElement = json.parseToJsonElement(jsonString)
 *
 * // Deserialize a stream of a single item from an input stream
 * val sequence = Json.decodeToSequence<Data>(ByteArrayInputStream(jsonString.encodeToByteArray()))
 * for (item in sequence) {
 *     println(item) // Prints deserialized Data value
 * }
 * ```
 *
 * Json instance also exposes its [configuration] that can be used in custom serializers
 * that rely on [JsonDecoder] and [JsonEncoder] for customizable behaviour.
 *
 * Json format configuration can be refined using the corresponding constructor:
 * ```
 * val defaultJson = Json {
 *     encodeDefaults = true
 *     ignoreUnknownKeys = true
 * }
 * // Will inherit the properties of defaultJson
 * val debugEndpointJson = Json(defaultJson) {
 *     // ignoreUnknownKeys and encodeDefaults are set to true
 *     prettyPrint = true
 * }
 * ```
 */
__attribute__((swift_name("Kotlinx_serialization_jsonJson")))
@interface Zkbrain_parserKotlinx_serialization_jsonJson : Zkbrain_parserBase <Zkbrain_parserKotlinx_serialization_coreStringFormat>
@property (class, readonly, getter=companion) Zkbrain_parserKotlinx_serialization_jsonJsonDefault *companion __attribute__((swift_name("companion")));
@property (readonly) Zkbrain_parserKotlinx_serialization_jsonJsonConfiguration *configuration __attribute__((swift_name("configuration")));
@property (readonly) Zkbrain_parserKotlinx_serialization_coreSerializersModule *serializersModule __attribute__((swift_name("serializersModule")));

/**
 * Deserializes the given [element] into a value of type [T] using the given [deserializer].
 *
 * @throws [SerializationException] if the given JSON element is not a valid JSON input for the type [T]
 * @throws [IllegalArgumentException] if the decoded input cannot be represented as a valid instance of type [T]
 */
- (id _Nullable)decodeFromJsonElementDeserializer:(id<Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy>)deserializer element:(Zkbrain_parserKotlinx_serialization_jsonJsonElement *)element __attribute__((swift_name("decodeFromJsonElement(deserializer:element:)")));

/**
 * Decodes and deserializes the given JSON [string] to the value of type [T] using deserializer
 * retrieved from the reified type parameter.
 * Example:
 * ```
 * @Serializable
 * data class Project(val name: String, val language: String)
 * //  Project(name=kotlinx.serialization, language=Kotlin)
 * println(Json.decodeFromString<Project>("""{"name":"kotlinx.serialization","language":"Kotlin"}"""))
 * ```
 *
 * @throws SerializationException in case of any decoding-specific error
 * @throws IllegalArgumentException if the decoded input is not a valid instance of [T]
 */
- (id _Nullable)decodeFromStringString:(NSString *)string __attribute__((swift_name("decodeFromString(string:)")));

/**
 * Deserializes the given JSON [string] into a value of type [T] using the given [deserializer].
 * Example:
 * ```
 * @Serializable
 * data class Project(val name: String, val language: String)
 * //  Project(name=kotlinx.serialization, language=Kotlin)
 * println(Json.decodeFromString(Project.serializer(), """{"name":"kotlinx.serialization","language":"Kotlin"}"""))
 * ```
 *
 * @throws [SerializationException] if the given JSON string is not a valid JSON input for the type [T]
 * @throws [IllegalArgumentException] if the decoded input cannot be represented as a valid instance of type [T]
 */
- (id _Nullable)decodeFromStringDeserializer:(id<Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy>)deserializer string:(NSString *)string __attribute__((swift_name("decodeFromString(deserializer:string:)")));

/**
 * Serializes the given [value] into an equivalent [JsonElement] using the given [serializer]
 *
 * @throws [SerializationException] if the given value cannot be serialized to JSON
 */
- (Zkbrain_parserKotlinx_serialization_jsonJsonElement *)encodeToJsonElementSerializer:(id<Zkbrain_parserKotlinx_serialization_coreSerializationStrategy>)serializer value:(id _Nullable)value __attribute__((swift_name("encodeToJsonElement(serializer:value:)")));

/**
 * Serializes the [value] of type [T] into an equivalent JSON using serializer
 * retrieved from the reified type parameter.
 *
 * Example of usage:
 * ```
 * @Serializable
 * class Project(val name: String, val language: String)
 *
 * val data = Project("kotlinx.serialization", "Kotlin")
 *
 * // Prints {"name":"kotlinx.serialization","language":"Kotlin"}
 * println(Json.encodeToString(data))
 * ```
 *
 * @throws [SerializationException] if the given value cannot be serialized to JSON.
 */
- (NSString *)encodeToStringValue:(id _Nullable)value __attribute__((swift_name("encodeToString(value:)")));

/**
 * Serializes the [value] into an equivalent JSON using the given [serializer].
 * This method is recommended to be used with an explicit serializer (e.g. the custom or third-party one),
 * otherwise the `encodeToString(value: T)` version might be preferred as the most concise one.
 *
 * Example of usage:
 * ```
 * @Serializable
 * class Project(val name: String, val language: String)
 *
 * val data = Project("kotlinx.serialization", "Kotlin")
 *
 * // Prints {"name":"kotlinx.serialization","language":"Kotlin"}
 * println(Json.encodeToString(Project.serializer(), data))
 * // The same as Json.encodeToString<T>(value: T) overload
 * println(Json.encodeToString(data))
 * ```
 *
 * @throws [SerializationException] if the given value cannot be serialized to JSON.
 */
- (NSString *)encodeToStringSerializer:(id<Zkbrain_parserKotlinx_serialization_coreSerializationStrategy>)serializer value:(id _Nullable)value __attribute__((swift_name("encodeToString(serializer:value:)")));

/**
 * Deserializes the given JSON [string] into a corresponding [JsonElement] representation.
 *
 * @throws [SerializationException] if the given string is not a valid JSON
 */
- (Zkbrain_parserKotlinx_serialization_jsonJsonElement *)parseToJsonElementString:(NSString *)string __attribute__((swift_name("parseToJsonElement(string:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinShortArray")))
@interface Zkbrain_parserKotlinShortArray : Zkbrain_parserBase
@property (readonly) int32_t size __attribute__((swift_name("size")));
+ (instancetype)arrayWithSize:(int32_t)size __attribute__((swift_name("init(size:)")));
+ (instancetype)arrayWithSize:(int32_t)size init:(Zkbrain_parserShort *(^)(Zkbrain_parserInt *))init __attribute__((swift_name("init(size:init:)")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (int16_t)getIndex:(int32_t)index __attribute__((swift_name("get(index:)")));
- (Zkbrain_parserKotlinShortIterator *)iterator __attribute__((swift_name("iterator()")));
- (void)setIndex:(int32_t)index value:(int16_t)value __attribute__((swift_name("set(index:value:)")));
@end

__attribute__((swift_name("KotlinIterator")))
@protocol Zkbrain_parserKotlinIterator
@required
- (BOOL)hasNext __attribute__((swift_name("hasNext()")));
- (id _Nullable)next __attribute__((swift_name("next()")));
@end

__attribute__((swift_name("KotlinByteIterator")))
@interface Zkbrain_parserKotlinByteIterator : Zkbrain_parserBase <Zkbrain_parserKotlinIterator>
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (Zkbrain_parserByte *)next __attribute__((swift_name("next()")));
- (int8_t)nextByte __attribute__((swift_name("nextByte()")));
@end

__attribute__((swift_name("Korlibs_stringCharset")))
@interface Zkbrain_parserKorlibs_stringCharset : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserKorlibs_stringCharsetCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *name __attribute__((swift_name("name")));
- (instancetype)initWithName:(NSString *)name __attribute__((swift_name("init(name:)"))) __attribute__((objc_designated_initializer));

/**
 * Decodes the [src] [ByteArray] [start]-[end] range using this [Charset]
 * and writes the result into the [out] [StringBuilder].
 *
 * Returns the number of consumed bytes ([end]-[start] if not under-flowing) and less if a character is not complete.
 **/
- (int32_t)decodeOut:(Zkbrain_parserKotlinStringBuilder *)out src:(Zkbrain_parserKotlinByteArray *)src start:(int32_t)start end:(int32_t)end __attribute__((swift_name("decode(out:src:start:end:)")));
- (void)encodeOut:(Zkbrain_parserKorlibs_platformByteArrayBuilder *)out src:(id)src start:(int32_t)start end:(int32_t)end __attribute__((swift_name("encode(out:src:start:end:)")));
- (int32_t)estimateNumberOfBytesForCharactersNchars:(int32_t)nchars __attribute__((swift_name("estimateNumberOfBytesForCharacters(nchars:)")));
- (int32_t)estimateNumberOfCharactersForBytesNbytes:(int32_t)nbytes __attribute__((swift_name("estimateNumberOfCharactersForBytes(nbytes:)")));
@end

__attribute__((swift_name("Korlibs_io_vfsVfsAttribute")))
@protocol Zkbrain_parserKorlibs_io_vfsVfsAttribute
@required
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Korlibs_io_vfsVfsOpenMode")))
@interface Zkbrain_parserKorlibs_io_vfsVfsOpenMode : Zkbrain_parserKotlinEnum<Zkbrain_parserKorlibs_io_vfsVfsOpenMode *>
@property (class, readonly) Zkbrain_parserKorlibs_io_vfsVfsOpenMode *read __attribute__((swift_name("read")));
@property (class, readonly) Zkbrain_parserKorlibs_io_vfsVfsOpenMode *write __attribute__((swift_name("write")));
@property (class, readonly) Zkbrain_parserKorlibs_io_vfsVfsOpenMode *append __attribute__((swift_name("append")));
@property (class, readonly) Zkbrain_parserKorlibs_io_vfsVfsOpenMode *createOrTruncate __attribute__((swift_name("createOrTruncate")));
@property (class, readonly) Zkbrain_parserKorlibs_io_vfsVfsOpenMode *create __attribute__((swift_name("create")));
@property (class, readonly) Zkbrain_parserKorlibs_io_vfsVfsOpenMode *createNew __attribute__((swift_name("createNew")));
@property (class, readonly) NSArray<Zkbrain_parserKorlibs_io_vfsVfsOpenMode *> *entries __attribute__((swift_name("entries")));
@property (readonly) BOOL append __attribute__((swift_name("append")));
@property (readonly) NSString *cmode __attribute__((swift_name("cmode")));
@property (readonly) BOOL createIfNotExists __attribute__((swift_name("createIfNotExists")));
@property (readonly) BOOL createNew __attribute__((swift_name("createNew")));
@property (readonly) BOOL read __attribute__((swift_name("read")));
@property (readonly) BOOL truncate __attribute__((swift_name("truncate")));
@property (readonly) BOOL write __attribute__((swift_name("write")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserKorlibs_io_vfsVfsOpenMode *> *)values __attribute__((swift_name("values()")));
@end


/** An interface that allows to close resources asynchronously. */
__attribute__((swift_name("Korlibs_platformAsyncCloseable")))
@protocol Zkbrain_parserKorlibs_platformAsyncCloseable
@required

/** Closes this resource.
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)closeWithCompletionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("close(completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_streamAsyncBaseStream")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncBaseStream <Zkbrain_parserKorlibs_platformAsyncCloseable>
@required
@end

__attribute__((swift_name("Korlibs_io_streamAsyncInputStream")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncInputStream <Zkbrain_parserKorlibs_io_streamAsyncBaseStream>
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readWithCompletionHandler:(void (^)(Zkbrain_parserInt * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("read(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readBuffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len completionHandler:(void (^)(Zkbrain_parserInt * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("read(buffer:offset:len:completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_streamAsyncGetPositionStream")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncGetPositionStream <Zkbrain_parserKorlibs_io_streamAsyncBaseStream>
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getPositionWithCompletionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getPosition(completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_streamAsyncGetLengthStream")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncGetLengthStream <Zkbrain_parserKorlibs_io_streamAsyncBaseStream>
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getLengthWithCompletionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getLength(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)hasLengthWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("hasLength(completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_streamAsyncInputStreamWithLength")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncInputStreamWithLength <Zkbrain_parserKorlibs_io_streamAsyncInputStream, Zkbrain_parserKorlibs_io_streamAsyncGetPositionStream, Zkbrain_parserKorlibs_io_streamAsyncGetLengthStream>
@required
@end

__attribute__((swift_name("Korlibs_io_streamAsyncOutputStream")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncOutputStream <Zkbrain_parserKorlibs_io_streamAsyncBaseStream>
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeByte:(int32_t)byte completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("write(byte:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeBuffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("write(buffer:offset:len:completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_streamAsyncPositionStream")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncPositionStream <Zkbrain_parserKorlibs_io_streamAsyncGetPositionStream>
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)setPositionValue:(int64_t)value completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("setPosition(value:completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_streamAsyncLengthStream")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncLengthStream <Zkbrain_parserKorlibs_io_streamAsyncGetLengthStream>
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)setLengthValue:(int64_t)value completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("setLength(value:completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_streamAsyncPositionLengthStream")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncPositionLengthStream <Zkbrain_parserKorlibs_io_streamAsyncPositionStream, Zkbrain_parserKorlibs_io_streamAsyncLengthStream>
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)eofWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("eof(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getAvailableWithCompletionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getAvailable(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)hasAvailableWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("hasAvailable(completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Korlibs_io_streamAsyncStream")))
@interface Zkbrain_parserKorlibs_io_streamAsyncStream : Zkbrain_parserBase <Zkbrain_parserKorlibs_datastructure_coreExtra, Zkbrain_parserKorlibs_io_streamAsyncInputStream, Zkbrain_parserKorlibs_io_streamAsyncInputStreamWithLength, Zkbrain_parserKorlibs_io_streamAsyncOutputStream, Zkbrain_parserKorlibs_io_streamAsyncPositionLengthStream, Zkbrain_parserKorlibs_platformAsyncCloseable>
@property (readonly) Zkbrain_parserKorlibs_io_streamAsyncStreamBase *base __attribute__((swift_name("base")));
@property Zkbrain_parserMutableDictionary<NSString *, id> * _Nullable extra __attribute__((swift_name("extra")));
@property int64_t position __attribute__((swift_name("position")));
@property (readonly) BOOL queue __attribute__((swift_name("queue")));
- (instancetype)initWithBase:(Zkbrain_parserKorlibs_io_streamAsyncStreamBase *)base position:(int64_t)position queue:(BOOL)queue __attribute__((swift_name("init(base:position:queue:)"))) __attribute__((objc_designated_initializer));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)closeWithCompletionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("close(completionHandler:)")));
- (Zkbrain_parserKorlibs_io_streamAsyncStream *)duplicate __attribute__((swift_name("duplicate()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getLengthWithCompletionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getLength(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getPositionWithCompletionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getPosition(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)hasLengthWithCompletionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("hasLength(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readBuffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len completionHandler:(void (^)(Zkbrain_parserInt * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("read(buffer:offset:len:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)setLengthValue:(int64_t)value completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("setLength(value:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)setPositionValue:(int64_t)value completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("setPosition(value:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)sizeWithCompletionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("size(completionHandler:)")));
- (NSString *)description __attribute__((swift_name("description()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeBuffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("write(buffer:offset:len:completionHandler:)")));
@end

__attribute__((swift_name("KotlinIterable")))
@protocol Zkbrain_parserKotlinIterable
@required
- (id<Zkbrain_parserKotlinIterator>)iterator __attribute__((swift_name("iterator()")));
@end

__attribute__((swift_name("KotlinLongProgression")))
@interface Zkbrain_parserKotlinLongProgression : Zkbrain_parserBase <Zkbrain_parserKotlinIterable>
@property (class, readonly, getter=companion) Zkbrain_parserKotlinLongProgressionCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) int64_t first __attribute__((swift_name("first")));
@property (readonly) int64_t last __attribute__((swift_name("last")));
@property (readonly) int64_t step __attribute__((swift_name("step")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (BOOL)isEmpty __attribute__((swift_name("isEmpty()")));
- (Zkbrain_parserKotlinLongIterator *)iterator __attribute__((swift_name("iterator()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((swift_name("KotlinClosedRange")))
@protocol Zkbrain_parserKotlinClosedRange
@required
- (BOOL)containsValue:(id)value __attribute__((swift_name("contains(value:)")));
- (BOOL)isEmpty __attribute__((swift_name("isEmpty()")));
@property (readonly) id endInclusive __attribute__((swift_name("endInclusive")));
@property (readonly) id start __attribute__((swift_name("start")));
@end


/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.9")
*/
__attribute__((swift_name("KotlinOpenEndRange")))
@protocol Zkbrain_parserKotlinOpenEndRange
@required
- (BOOL)containsValue_:(id)value __attribute__((swift_name("contains(value_:)")));
- (BOOL)isEmpty __attribute__((swift_name("isEmpty()")));
@property (readonly) id endExclusive __attribute__((swift_name("endExclusive")));
@property (readonly) id start __attribute__((swift_name("start")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinLongRange")))
@interface Zkbrain_parserKotlinLongRange : Zkbrain_parserKotlinLongProgression <Zkbrain_parserKotlinClosedRange, Zkbrain_parserKotlinOpenEndRange>
@property (class, readonly, getter=companion) Zkbrain_parserKotlinLongRangeCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) Zkbrain_parserLong *endExclusive __attribute__((swift_name("endExclusive"))) __attribute__((deprecated("Can throw an exception when it's impossible to represent the value with Long type, for example, when the range includes MAX_VALUE. It's recommended to use 'endInclusive' property that doesn't throw.")));
@property (readonly) Zkbrain_parserLong *endInclusive __attribute__((swift_name("endInclusive")));
@property (readonly) Zkbrain_parserLong *start __attribute__((swift_name("start")));
- (instancetype)initWithStart:(int64_t)start endInclusive:(int64_t)endInclusive __attribute__((swift_name("init(start:endInclusive:)"))) __attribute__((objc_designated_initializer));
- (BOOL)containsValue:(Zkbrain_parserLong *)value __attribute__((swift_name("contains(value:)")));
- (BOOL)containsValue_:(Zkbrain_parserLong *)value __attribute__((swift_name("contains(value_:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (BOOL)isEmpty __attribute__((swift_name("isEmpty()")));
- (NSString *)description __attribute__((swift_name("description()")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.9")
*/
@end

__attribute__((swift_name("KotlinIntProgression")))
@interface Zkbrain_parserKotlinIntProgression : Zkbrain_parserBase <Zkbrain_parserKotlinIterable>
@property (class, readonly, getter=companion) Zkbrain_parserKotlinIntProgressionCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) int32_t first __attribute__((swift_name("first")));
@property (readonly) int32_t last __attribute__((swift_name("last")));
@property (readonly) int32_t step __attribute__((swift_name("step")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (BOOL)isEmpty __attribute__((swift_name("isEmpty()")));
- (Zkbrain_parserKotlinIntIterator *)iterator __attribute__((swift_name("iterator()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinIntRange")))
@interface Zkbrain_parserKotlinIntRange : Zkbrain_parserKotlinIntProgression <Zkbrain_parserKotlinClosedRange, Zkbrain_parserKotlinOpenEndRange>
@property (class, readonly, getter=companion) Zkbrain_parserKotlinIntRangeCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) Zkbrain_parserInt *endExclusive __attribute__((swift_name("endExclusive"))) __attribute__((deprecated("Can throw an exception when it's impossible to represent the value with Int type, for example, when the range includes MAX_VALUE. It's recommended to use 'endInclusive' property that doesn't throw.")));
@property (readonly) Zkbrain_parserInt *endInclusive __attribute__((swift_name("endInclusive")));
@property (readonly) Zkbrain_parserInt *start __attribute__((swift_name("start")));
- (instancetype)initWithStart:(int32_t)start endInclusive:(int32_t)endInclusive __attribute__((swift_name("init(start:endInclusive:)"))) __attribute__((objc_designated_initializer));
- (BOOL)containsValue:(Zkbrain_parserInt *)value __attribute__((swift_name("contains(value:)")));
- (BOOL)containsValue_:(Zkbrain_parserInt *)value __attribute__((swift_name("contains(value_:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (BOOL)isEmpty __attribute__((swift_name("isEmpty()")));
- (NSString *)description __attribute__((swift_name("description()")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.9")
*/
@end

__attribute__((swift_name("KotlinFunction")))
@protocol Zkbrain_parserKotlinFunction
@required
@end

__attribute__((swift_name("KotlinSuspendFunction2")))
@protocol Zkbrain_parserKotlinSuspendFunction2 <Zkbrain_parserKotlinFunction>
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)invokeP1:(id _Nullable)p1 p2:(id _Nullable)p2 completionHandler:(void (^)(id _Nullable_result, NSError * _Nullable))completionHandler __attribute__((swift_name("invoke(p1:p2:completionHandler:)")));
@end

__attribute__((swift_name("KotlinSuspendFunction1")))
@protocol Zkbrain_parserKotlinSuspendFunction1 <Zkbrain_parserKotlinFunction>
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)invokeP1:(id _Nullable)p1 completionHandler:(void (^)(id _Nullable_result, NSError * _Nullable))completionHandler __attribute__((swift_name("invoke(p1:completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_streamAsyncRAOutputStream")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncRAOutputStream
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writePosition:(int64_t)position buffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("write(position:buffer:offset:len:completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_streamAsyncRAInputStream")))
@protocol Zkbrain_parserKorlibs_io_streamAsyncRAInputStream
@required

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readPosition:(int64_t)position buffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len completionHandler:(void (^)(Zkbrain_parserInt * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("read(position:buffer:offset:len:completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_vfsVfsProcessHandler")))
@interface Zkbrain_parserKorlibs_io_vfsVfsProcessHandler : Zkbrain_parserBase
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)onErrData:(Zkbrain_parserKotlinByteArray *)data completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("onErr(data:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)onOutData:(Zkbrain_parserKotlinByteArray *)data completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("onOut(data:completionHandler:)")));
@end

__attribute__((swift_name("Korlibs_io_vfsVfs")))
@interface Zkbrain_parserKorlibs_io_vfsVfs : Zkbrain_parserBase <Zkbrain_parserKorlibs_platformAsyncCloseable>
@property (readonly) NSString *absolutePath __attribute__((swift_name("absolutePath")));
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfsFile *root __attribute__((swift_name("root")));
@property (readonly) NSArray<id<Zkbrain_parserKotlinKClass>> *supportedAttributeTypes __attribute__((swift_name("supportedAttributeTypes")));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
 * @note This method has protected visibility in Kotlin source and is intended only for use by subclasses.
*/
- (void)checkExecFolderPath:(NSString *)path cmdAndArgs:(NSArray<NSString *> *)cmdAndArgs completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("checkExecFolder(path:cmdAndArgs:completionHandler:)")));

/**
 * Change Unix Permissions for [path] to [mode]
 *
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)chmodPath:(NSString *)path mode:(int32_t)mode completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("chmod(path:mode:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)closeWithCompletionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("close(completionHandler:)")));
- (Zkbrain_parserKorlibs_io_vfsVfsStat *)createExistsStatPath:(NSString *)path isDirectory:(BOOL)isDirectory size:(int64_t)size device:(int64_t)device inode:(int64_t)inode mode:(int32_t)mode owner:(NSString *)owner group:(NSString *)group createTime:(double)createTime modifiedTime:(double)modifiedTime lastAccessTime:(double)lastAccessTime extraInfo:(id _Nullable)extraInfo id:(NSString * _Nullable)id cache:(BOOL)cache __attribute__((swift_name("createExistsStat(path:isDirectory:size:device:inode:mode:owner:group:createTime:modifiedTime:lastAccessTime:extraInfo:id:cache:)")));
- (Zkbrain_parserKorlibs_io_vfsVfsStat *)createNonExistsStatPath:(NSString *)path extraInfo:(id _Nullable)extraInfo cache:(BOOL)cache exception:(Zkbrain_parserKotlinThrowable * _Nullable)exception __attribute__((swift_name("createNonExistsStat(path:extraInfo:cache:exception:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)deletePath:(NSString *)path completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("delete(path:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)execPath:(NSString *)path cmdAndArgs:(NSArray<NSString *> *)cmdAndArgs env:(NSDictionary<NSString *, NSString *> *)env handler:(Zkbrain_parserKorlibs_io_vfsVfsProcessHandler *)handler completionHandler:(void (^)(Zkbrain_parserInt * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("exec(path:cmdAndArgs:env:handler:completionHandler:)")));
- (Zkbrain_parserKorlibs_io_vfsVfsFile *)filePath:(NSString *)path __attribute__((swift_name("file(path:)")));
- (id _Nullable)get:(id)receiver __attribute__((swift_name("get(_:)")));
- (Zkbrain_parserKorlibs_io_vfsVfsFile *)getPath:(NSString *)path __attribute__((swift_name("get(path:)")));
- (NSString *)getAbsolutePathPath:(NSString *)path __attribute__((swift_name("getAbsolutePath(path:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getAttributesPath:(NSString *)path completionHandler:(void (^)(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getAttributes(path:completionHandler:)")));

/**
 * @note This method has protected visibility in Kotlin source and is intended only for use by subclasses.
*/
- (NSDictionary<NSString *, NSString *> *)getDefaultEnvironments __attribute__((swift_name("getDefaultEnvironments()")));
- (id<Zkbrain_parserKorlibs_io_vfsVfsFileKind>)getKindValue:(id _Nullable)value __attribute__((swift_name("getKind(value:)")));
- (id<Zkbrain_parserKorlibs_io_vfsVfsAttribute> _Nullable)getOrNull:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)receiver __attribute__((swift_name("getOrNull(_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getUnderlyingUnscapedFilePath:(NSString *)path completionHandler:(void (^)(Zkbrain_parserKorlibs_io_vfsFinalVfsFile * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getUnderlyingUnscapedFile(path:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)isCaseSensitivePath:(NSString *)path completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("isCaseSensitive(path:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listFlowPath:(NSString *)path completionHandler:(void (^)(id<Zkbrain_parserKotlinx_coroutines_coreFlow> _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listFlow(path:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)listSimplePath:(NSString *)path completionHandler:(void (^)(NSArray<Zkbrain_parserKorlibs_io_vfsVfsFile *> * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("listSimple(path:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)mkdirPath:(NSString *)path attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("mkdir(path:attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)mkdirsPath:(NSString *)path attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("mkdirs(path:attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)openPath:(NSString *)path mode:(Zkbrain_parserKorlibs_io_vfsVfsOpenMode *)mode completionHandler:(void (^)(Zkbrain_parserKorlibs_io_streamAsyncStream * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("open(path:mode:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)openInputStreamPath:(NSString *)path completionHandler:(void (^)(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream> _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("openInputStream(path:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)putPath:(NSString *)path content:(id<Zkbrain_parserKorlibs_io_streamAsyncInputStream>)content attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("put(path:content:attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)putPath:(NSString *)path content:(Zkbrain_parserKotlinByteArray *)content attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler_:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("put(path:content:attributes:completionHandler_:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readChunkPath:(NSString *)path offset:(int64_t)offset size:(int32_t)size completionHandler:(void (^)(Zkbrain_parserKotlinByteArray * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("readChunk(path:offset:size:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readRangePath:(NSString *)path range:(Zkbrain_parserKotlinLongRange *)range completionHandler:(void (^)(Zkbrain_parserKotlinByteArray * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("readRange(path:range:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)renameSrc:(NSString *)src dst:(NSString *)dst completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("rename(src:dst:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)rmdirPath:(NSString *)path completionHandler:(void (^)(Zkbrain_parserBoolean * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("rmdir(path:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)setAttributesPath:(NSString *)path attributes:(NSArray<id<Zkbrain_parserKorlibs_io_vfsVfsAttribute>> *)attributes completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("setAttributes(path:attributes:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)setSizePath:(NSString *)path size:(int64_t)size completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("setSize(path:size:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)statPath:(NSString *)path completionHandler:(void (^)(Zkbrain_parserKorlibs_io_vfsVfsStat * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("stat(path:completionHandler:)")));
- (NSString *)description __attribute__((swift_name("description()")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)touchPath:(NSString *)path time:(double)time atime:(double)atime completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("touch(path:time:atime:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)watchPath:(NSString *)path handler:(void (^)(Zkbrain_parserKorlibs_io_vfsVfsFileEvent *))handler completionHandler:(void (^)(id<Zkbrain_parserKotlinAutoCloseable> _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("watch(path:handler:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writeChunkPath:(NSString *)path data:(Zkbrain_parserKotlinByteArray *)data offset:(int64_t)offset resize:(BOOL)resize completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("writeChunk(path:data:offset:resize:completionHandler:)")));

/**
 * @note This property has protected visibility in Kotlin source and is intended only for use by subclasses.
*/
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Korlibs_io_vfsVfs.FileEvent")))
@interface Zkbrain_parserKorlibs_io_vfsVfsFileEvent : Zkbrain_parserBase
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfsFile *file __attribute__((swift_name("file")));
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfsFileEventKind *kind __attribute__((swift_name("kind")));
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfsFile * _Nullable other __attribute__((swift_name("other")));
- (instancetype)initWithKind:(Zkbrain_parserKorlibs_io_vfsVfsFileEventKind *)kind file:(Zkbrain_parserKorlibs_io_vfsVfsFile *)file other:(Zkbrain_parserKorlibs_io_vfsVfsFile * _Nullable)other __attribute__((swift_name("init(kind:file:other:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserKorlibs_io_vfsVfsFileEvent *)doCopyKind:(Zkbrain_parserKorlibs_io_vfsVfsFileEventKind *)kind file:(Zkbrain_parserKorlibs_io_vfsVfsFile *)file other:(Zkbrain_parserKorlibs_io_vfsVfsFile * _Nullable)other __attribute__((swift_name("doCopy(kind:file:other:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * Serial kind is an intrinsic property of [SerialDescriptor] that indicates how
 * the corresponding type is structurally represented by its serializer.
 *
 * Kind is used by serialization formats to determine how exactly the given type
 * should be serialized. For example, JSON format detects the kind of the value and,
 * depending on that, may write it as a plain value for primitive kinds, open a
 * curly brace '{' for class-like structures and square bracket '[' for list- and array- like structures.
 *
 * Kinds are used both during serialization, to serialize a value properly and statically, and
 * to introspect the type structure or build serialization schema.
 *
 * Kind should match the structure of the serialized form, not the structure of the corresponding Kotlin class.
 * Meaning that if serializable class `class IntPair(val left: Int, val right: Int)` is represented by the serializer
 * as a single `Long` value, its descriptor should have [PrimitiveKind.LONG] without nested elements even though the class itself
 * represents a structure with two primitive fields.
 */
__attribute__((swift_name("Kotlinx_serialization_coreSerialKind")))
@interface Zkbrain_parserKotlinx_serialization_coreSerialKind : Zkbrain_parserBase
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end


/**
 * Polymorphic kind represents a (bounded) polymorphic value, that is referred
 * by some base class or interface, but its structure is defined by one of the possible implementations.
 * Polymorphic kind is, by its definition, a union kind and is extracted to its own subtype to emphasize
 * bounded and sealed polymorphism common property: not knowing the actual type statically and requiring
 * formats to additionally encode it.
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
__attribute__((swift_name("Kotlinx_serialization_corePolymorphicKind")))
@interface Zkbrain_parserKotlinx_serialization_corePolymorphicKind : Zkbrain_parserKotlinx_serialization_coreSerialKind
@end


/**
 * Open polymorphic kind represents statically unknown type that is hidden behind a given base class or interface.
 * [PolymorphicSerializer] can be used as an example of polymorphic serialization.
 *
 * Due to security concerns and typical mistakes that arises from polymorphic serialization, by default
 * `kotlinx.serialization` provides only bounded polymorphic serialization, forcing users to register all possible
 * serializers for a given base class or interface.
 *
 * To introspect descriptor of this kind (e.g. list possible subclasses), an instance of [SerializersModule] is required.
 * See [capturedKClass] extension property for more details.
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePolymorphicKind.OPEN")))
@interface Zkbrain_parserKotlinx_serialization_corePolymorphicKindOPEN : Zkbrain_parserKotlinx_serialization_corePolymorphicKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePolymorphicKindOPEN *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Open polymorphic kind represents statically unknown type that is hidden behind a given base class or interface.
 * [PolymorphicSerializer] can be used as an example of polymorphic serialization.
 *
 * Due to security concerns and typical mistakes that arises from polymorphic serialization, by default
 * `kotlinx.serialization` provides only bounded polymorphic serialization, forcing users to register all possible
 * serializers for a given base class or interface.
 *
 * To introspect descriptor of this kind (e.g. list possible subclasses), an instance of [SerializersModule] is required.
 * See [capturedKClass] extension property for more details.
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)oPEN __attribute__((swift_name("init()")));
@end


/**
 * Sealed kind represents Kotlin sealed classes, where all subclasses are known statically at the moment of declaration.
 * [SealedClassSerializer] can be used as an example of sealed serialization.
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePolymorphicKind.SEALED")))
@interface Zkbrain_parserKotlinx_serialization_corePolymorphicKindSEALED : Zkbrain_parserKotlinx_serialization_corePolymorphicKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePolymorphicKindSEALED *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Sealed kind represents Kotlin sealed classes, where all subclasses are known statically at the moment of declaration.
 * [SealedClassSerializer] can be used as an example of sealed serialization.
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)sEALED __attribute__((swift_name("init()")));
@end


/**
 * Values of primitive kinds usually are represented as a single value.
 * All default serializers for Kotlin [primitives types](https://kotlinlang.org/docs/tutorials/kotlin-for-py/primitive-data-types-and-their-limitations.html)
 * and [String] have primitive kind.
 *
 * ### Serializers interaction
 *
 * Serialization formats typically handle these kinds by calling a corresponding primitive method on encoder or decoder.
 * For example, if the following serializable class `class Color(val red: Byte, val green: Byte, val blue: Byte)` is represented by your serializer
 * as a single [Int] value, a typical serializer will serialize its value in the following manner:
 * ```
 * val intValue = color.rgbToInt()
 * encoder.encodeInt(intValue)
 * ```
 * and a corresponding [Decoder] counterpart.
 *
 * ### Implementation note
 *
 * Serial descriptors for primitive kinds are not expected to have any nested elements, thus its element count should be zero.
 * If a class is represented as a primitive value, its corresponding serial name *should not* be equal to the corresponding primitive type name.
 * For the `Color` example, represented as single [Int], its descriptor should have [INT] kind, zero elements and serial name **not equals**
 * to `kotlin.Int`: `PrimitiveDescriptor("my.package.ColorAsInt", PrimitiveKind.INT)`
 */
__attribute__((swift_name("Kotlinx_serialization_corePrimitiveKind")))
@interface Zkbrain_parserKotlinx_serialization_corePrimitiveKind : Zkbrain_parserKotlinx_serialization_coreSerialKind
@end


/**
 * Primitive kind that represents a boolean `true`/`false` value.
 * Corresponding Kotlin primitive is [Boolean].
 * Corresponding encoder and decoder methods are [Encoder.encodeBoolean] and [Decoder.decodeBoolean].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePrimitiveKind.BOOLEAN")))
@interface Zkbrain_parserKotlinx_serialization_corePrimitiveKindBOOLEAN : Zkbrain_parserKotlinx_serialization_corePrimitiveKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePrimitiveKindBOOLEAN *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Primitive kind that represents a boolean `true`/`false` value.
 * Corresponding Kotlin primitive is [Boolean].
 * Corresponding encoder and decoder methods are [Encoder.encodeBoolean] and [Decoder.decodeBoolean].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)bOOLEAN __attribute__((swift_name("init()")));
@end


/**
 * Primitive kind that represents a single byte value.
 * Corresponding Kotlin primitive is [Byte].
 * Corresponding encoder and decoder methods are [Encoder.encodeByte] and [Decoder.decodeByte].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePrimitiveKind.BYTE")))
@interface Zkbrain_parserKotlinx_serialization_corePrimitiveKindBYTE : Zkbrain_parserKotlinx_serialization_corePrimitiveKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePrimitiveKindBYTE *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Primitive kind that represents a single byte value.
 * Corresponding Kotlin primitive is [Byte].
 * Corresponding encoder and decoder methods are [Encoder.encodeByte] and [Decoder.decodeByte].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)bYTE __attribute__((swift_name("init()")));
@end


/**
 * Primitive kind that represents a 16-bit unicode character value.
 * Corresponding Kotlin primitive is [Char].
 * Corresponding encoder and decoder methods are [Encoder.encodeChar] and [Decoder.decodeChar].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePrimitiveKind.CHAR")))
@interface Zkbrain_parserKotlinx_serialization_corePrimitiveKindCHAR : Zkbrain_parserKotlinx_serialization_corePrimitiveKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePrimitiveKindCHAR *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Primitive kind that represents a 16-bit unicode character value.
 * Corresponding Kotlin primitive is [Char].
 * Corresponding encoder and decoder methods are [Encoder.encodeChar] and [Decoder.decodeChar].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)cHAR __attribute__((swift_name("init()")));
@end


/**
 * Primitive kind that represents a 64-bit IEEE 754 floating point value.
 * Corresponding Kotlin primitive is [Double].
 * Corresponding encoder and decoder methods are [Encoder.encodeDouble] and [Decoder.decodeDouble].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePrimitiveKind.DOUBLE")))
@interface Zkbrain_parserKotlinx_serialization_corePrimitiveKindDOUBLE : Zkbrain_parserKotlinx_serialization_corePrimitiveKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePrimitiveKindDOUBLE *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Primitive kind that represents a 64-bit IEEE 754 floating point value.
 * Corresponding Kotlin primitive is [Double].
 * Corresponding encoder and decoder methods are [Encoder.encodeDouble] and [Decoder.decodeDouble].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)dOUBLE __attribute__((swift_name("init()")));
@end


/**
 * Primitive kind that represents a 32-bit IEEE 754 floating point value.
 * Corresponding Kotlin primitive is [Float].
 * Corresponding encoder and decoder methods are [Encoder.encodeFloat] and [Decoder.decodeFloat].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePrimitiveKind.FLOAT")))
@interface Zkbrain_parserKotlinx_serialization_corePrimitiveKindFLOAT : Zkbrain_parserKotlinx_serialization_corePrimitiveKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePrimitiveKindFLOAT *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Primitive kind that represents a 32-bit IEEE 754 floating point value.
 * Corresponding Kotlin primitive is [Float].
 * Corresponding encoder and decoder methods are [Encoder.encodeFloat] and [Decoder.decodeFloat].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)fLOAT __attribute__((swift_name("init()")));
@end


/**
 * Primitive kind that represents a 32-bit int value.
 * Corresponding Kotlin primitive is [Int].
 * Corresponding encoder and decoder methods are [Encoder.encodeInt] and [Decoder.decodeInt].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePrimitiveKind.INT")))
@interface Zkbrain_parserKotlinx_serialization_corePrimitiveKindINT : Zkbrain_parserKotlinx_serialization_corePrimitiveKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePrimitiveKindINT *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Primitive kind that represents a 32-bit int value.
 * Corresponding Kotlin primitive is [Int].
 * Corresponding encoder and decoder methods are [Encoder.encodeInt] and [Decoder.decodeInt].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)iNT __attribute__((swift_name("init()")));
@end


/**
 * Primitive kind that represents a 64-bit long value.
 * Corresponding Kotlin primitive is [Long].
 * Corresponding encoder and decoder methods are [Encoder.encodeLong] and [Decoder.decodeLong].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePrimitiveKind.LONG")))
@interface Zkbrain_parserKotlinx_serialization_corePrimitiveKindLONG : Zkbrain_parserKotlinx_serialization_corePrimitiveKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePrimitiveKindLONG *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Primitive kind that represents a 64-bit long value.
 * Corresponding Kotlin primitive is [Long].
 * Corresponding encoder and decoder methods are [Encoder.encodeLong] and [Decoder.decodeLong].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)lONG __attribute__((swift_name("init()")));
@end


/**
 * Primitive kind that represents a 16-bit short value.
 * Corresponding Kotlin primitive is [Short].
 * Corresponding encoder and decoder methods are [Encoder.encodeShort] and [Decoder.decodeShort].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePrimitiveKind.SHORT")))
@interface Zkbrain_parserKotlinx_serialization_corePrimitiveKindSHORT : Zkbrain_parserKotlinx_serialization_corePrimitiveKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePrimitiveKindSHORT *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Primitive kind that represents a 16-bit short value.
 * Corresponding Kotlin primitive is [Short].
 * Corresponding encoder and decoder methods are [Encoder.encodeShort] and [Decoder.decodeShort].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)sHORT __attribute__((swift_name("init()")));
@end


/**
 * Primitive kind that represents a string value.
 * Corresponding Kotlin primitive is [String].
 * Corresponding encoder and decoder methods are [Encoder.encodeString] and [Decoder.decodeString].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_corePrimitiveKind.STRING")))
@interface Zkbrain_parserKotlinx_serialization_corePrimitiveKindSTRING : Zkbrain_parserKotlinx_serialization_corePrimitiveKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_corePrimitiveKindSTRING *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Primitive kind that represents a string value.
 * Corresponding Kotlin primitive is [String].
 * Corresponding encoder and decoder methods are [Encoder.encodeString] and [Decoder.decodeString].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)sTRING __attribute__((swift_name("init()")));
@end


/**
 * Represents an "unknown" type that will be known only at the moment of the serialization.
 * Effectively it defers the choice of the serializer to a moment of the serialization, and can
 * be used for [contextual][Contextual] serialization.
 *
 * To introspect descriptor of this kind, an instance of [SerializersModule] is required.
 * See [capturedKClass] extension property for more details.
 * However, if possible options are known statically (e.g. for sealed classes), they can be
 * enumerated in child descriptors similarly to [ENUM].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_coreSerialKind.CONTEXTUAL")))
@interface Zkbrain_parserKotlinx_serialization_coreSerialKindCONTEXTUAL : Zkbrain_parserKotlinx_serialization_coreSerialKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_coreSerialKindCONTEXTUAL *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Represents an "unknown" type that will be known only at the moment of the serialization.
 * Effectively it defers the choice of the serializer to a moment of the serialization, and can
 * be used for [contextual][Contextual] serialization.
 *
 * To introspect descriptor of this kind, an instance of [SerializersModule] is required.
 * See [capturedKClass] extension property for more details.
 * However, if possible options are known statically (e.g. for sealed classes), they can be
 * enumerated in child descriptors similarly to [ENUM].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)cONTEXTUAL __attribute__((swift_name("init()")));
@end


/**
 * Represents a Kotlin [Enum] with statically known values.
 * All enum values should be enumerated in descriptor elements.
 * Each element descriptor of a [Enum] kind represents an instance of a particular enum
 * and has an [StructureKind.OBJECT] kind.
 * Each [positional name][SerialDescriptor.getElementName] contains a corresponding enum element [name][Enum.name].
 *
 * Corresponding encoder and decoder methods are [Encoder.encodeEnum] and [Decoder.decodeEnum].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_coreSerialKind.ENUM")))
@interface Zkbrain_parserKotlinx_serialization_coreSerialKindENUM : Zkbrain_parserKotlinx_serialization_coreSerialKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_coreSerialKindENUM *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Represents a Kotlin [Enum] with statically known values.
 * All enum values should be enumerated in descriptor elements.
 * Each element descriptor of a [Enum] kind represents an instance of a particular enum
 * and has an [StructureKind.OBJECT] kind.
 * Each [positional name][SerialDescriptor.getElementName] contains a corresponding enum element [name][Enum.name].
 *
 * Corresponding encoder and decoder methods are [Encoder.encodeEnum] and [Decoder.decodeEnum].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)eNUM __attribute__((swift_name("init()")));
@end


/**
 * Structure kind represents values with composite structure of nested elements of depth and arbitrary number.
 * We acknowledge following structured kinds:
 *
 * ### Regular classes
 * The most common case for serialization, that represents an arbitrary structure with fixed count of elements.
 * When the regular Kotlin class is marked as [Serializable], its descriptor kind will be [CLASS].
 *
 * ### Lists
 * [LIST] represent a structure with potentially unknown in advance number of elements of the same type.
 * All standard serializable [List] implementors and arrays are represented as [LIST] kind of the same type.
 *
 * ### Maps
 * [MAP] represent a structure with potentially unknown in advance number of key-value pairs of the same type.
 * All standard serializable [Map] implementors are represented as [Map] kind of the same type.
 *
 * ### Kotlin objects
 * A singleton object defined with `object` keyword with an [OBJECT] kind.
 * By default, objects are serialized as empty structures without any states and their identity is preserved
 * across serialization within the same process, so you always have the same instance of the object.
 *
 * ### Serializers interaction
 * Serialization formats typically handle these kinds by marking structure start and end.
 * E.g. the following serializable class `class IntHolder(myValue: Int)` of structure kind [CLASS] is handled by
 * serializer as the following call sequence:
 * ```
 * val composite = encoder.beginStructure(descriptor) // Denotes the start of the structure
 * composite.encodeIntElement(descriptor, index = 0, holder.myValue)
 * composite.endStructure(descriptor) // Denotes the end of the structure
 * ```
 * and its corresponding [Decoder] counterpart.
 *
 * ### Serial descriptor implementors note
 * These kinds can be used not only for collection and regular classes.
 * For example, provided serializer for [Map.Entry] represents it as [Map] type, so it is serialized
 * as `{"actualKey": "actualValue"}` map directly instead of `{"key": "actualKey", "value": "actualValue"}`
 */
__attribute__((swift_name("Kotlinx_serialization_coreStructureKind")))
@interface Zkbrain_parserKotlinx_serialization_coreStructureKind : Zkbrain_parserKotlinx_serialization_coreSerialKind
@end


/**
 * Structure kind for regular classes with an arbitrary, but known statically, structure.
 * Serializers typically encode classes with calls to [Encoder.beginStructure] and [CompositeEncoder.endStructure],
 * writing the elements of the class between these calls.
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_coreStructureKind.CLASS")))
@interface Zkbrain_parserKotlinx_serialization_coreStructureKindCLASS : Zkbrain_parserKotlinx_serialization_coreStructureKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_coreStructureKindCLASS *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Structure kind for regular classes with an arbitrary, but known statically, structure.
 * Serializers typically encode classes with calls to [Encoder.beginStructure] and [CompositeEncoder.endStructure],
 * writing the elements of the class between these calls.
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)cLASS __attribute__((swift_name("init()")));
@end


/**
 * Structure kind for lists and arrays of an arbitrary length.
 * Serializers typically encode classes with calls to [Encoder.beginCollection] and [CompositeEncoder.endStructure],
 * writing the elements of the list between these calls.
 * Built-in list serializers treat elements as homogeneous, though application-specific serializers may impose
 * application-specific restrictions on specific [LIST] types.
 *
 * Example of such application-specific serialization may be class `class ListOfThreeElements() : List<Any>`,
 * for which an author of the serializer knows that while it is `List<Any>`, in fact, is always has three elements
 * of a known type (e.g. the first is always a string, the second one is always an int etc.)
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_coreStructureKind.LIST")))
@interface Zkbrain_parserKotlinx_serialization_coreStructureKindLIST : Zkbrain_parserKotlinx_serialization_coreStructureKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_coreStructureKindLIST *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Structure kind for lists and arrays of an arbitrary length.
 * Serializers typically encode classes with calls to [Encoder.beginCollection] and [CompositeEncoder.endStructure],
 * writing the elements of the list between these calls.
 * Built-in list serializers treat elements as homogeneous, though application-specific serializers may impose
 * application-specific restrictions on specific [LIST] types.
 *
 * Example of such application-specific serialization may be class `class ListOfThreeElements() : List<Any>`,
 * for which an author of the serializer knows that while it is `List<Any>`, in fact, is always has three elements
 * of a known type (e.g. the first is always a string, the second one is always an int etc.)
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)lIST __attribute__((swift_name("init()")));
@end


/**
 * Structure kind for maps of an arbitrary length.
 * Serializers typically encode classes with calls to [Encoder.beginCollection] and [CompositeEncoder.endStructure],
 * writing the elements of the map between these calls.
 *
 * Built-in map serializers treat elements as homogeneous, though application-specific serializers may impose
 * application-specific restrictions on specific [MAP] types.
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_coreStructureKind.MAP")))
@interface Zkbrain_parserKotlinx_serialization_coreStructureKindMAP : Zkbrain_parserKotlinx_serialization_coreStructureKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_coreStructureKindMAP *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Structure kind for maps of an arbitrary length.
 * Serializers typically encode classes with calls to [Encoder.beginCollection] and [CompositeEncoder.endStructure],
 * writing the elements of the map between these calls.
 *
 * Built-in map serializers treat elements as homogeneous, though application-specific serializers may impose
 * application-specific restrictions on specific [MAP] types.
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)mAP __attribute__((swift_name("init()")));
@end


/**
 * Structure kind for singleton objects defined with `object` keyword.
 * By default, objects are serialized as empty structures without any state and their identity is preserved
 * across serialization within the same process, so you always have the same instance of the object.
 *
 * Empty structure is represented as a call to [Encoder.beginStructure] with the following [CompositeEncoder.endStructure]
 * without any intermediate encodings.
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_coreStructureKind.OBJECT")))
@interface Zkbrain_parserKotlinx_serialization_coreStructureKindOBJECT : Zkbrain_parserKotlinx_serialization_coreStructureKind
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_coreStructureKindOBJECT *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Structure kind for singleton objects defined with `object` keyword.
 * By default, objects are serialized as empty structures without any state and their identity is preserved
 * across serialization within the same process, so you always have the same instance of the object.
 *
 * Empty structure is represented as a call to [Encoder.beginStructure] with the following [CompositeEncoder.endStructure]
 * without any intermediate encodings.
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)oBJECT __attribute__((swift_name("init()")));
@end


/**
 * Class representing JSON primitive value.
 * JSON primitives include numbers, strings, booleans and special null value [JsonNull].
 *
 * @note annotations
 *   kotlinx.serialization.Serializable(with=NormalClass(value=kotlinx/serialization/json/JsonPrimitiveSerializer))
*/
__attribute__((swift_name("Kotlinx_serialization_jsonJsonPrimitive")))
@interface Zkbrain_parserKotlinx_serialization_jsonJsonPrimitive : Zkbrain_parserKotlinx_serialization_jsonJsonElement
@property (class, readonly, getter=companion) Zkbrain_parserKotlinx_serialization_jsonJsonPrimitiveCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) NSString *content __attribute__((swift_name("content")));
@property (readonly) BOOL isString __attribute__((swift_name("isString")));
- (NSString *)description __attribute__((swift_name("description()")));

/**
 * Content of given element without quotes. For [JsonNull], this method returns a "null" string.
 * [JsonPrimitive.contentOrNull] should be used for [JsonNull] to get a `null`.
 */

/**
 * Indicates whether the primitive was explicitly constructed from [String] and
 * whether it should be serialized as one. E.g. `JsonPrimitive("42")` is represented
 * by a string, while `JsonPrimitive(42)` is not.
 * These primitives will be serialized as `"42"` and `42` respectively.
 */
@end


/**
 * Class representing JSON `null` value
 *
 * @note annotations
 *   kotlinx.serialization.Serializable(with=NormalClass(value=kotlinx/serialization/json/JsonNullSerializer))
*/
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_jsonJsonNull")))
@interface Zkbrain_parserKotlinx_serialization_jsonJsonNull : Zkbrain_parserKotlinx_serialization_jsonJsonPrimitive
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_jsonJsonNull *shared __attribute__((swift_name("shared")));
@property (readonly) NSString *content __attribute__((swift_name("content")));
@property (readonly) BOOL isString __attribute__((swift_name("isString")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Class representing JSON `null` value
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)jsonNull __attribute__((swift_name("init()")));

/**
 * Class representing JSON `null` value
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));

/**
 * Class representing JSON `null` value
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializerTypeParamsSerializers:(Zkbrain_parserKotlinArray<id<Zkbrain_parserKotlinx_serialization_coreKSerializer>> *)typeParamsSerializers __attribute__((swift_name("serializer(typeParamsSerializers:)")));
@end


/**
 * Encoder is a core serialization primitive that encapsulates the knowledge of the underlying
 * format and its storage, exposing only structural methods to the serializer, making it completely
 * format-agnostic. Serialization process transforms a single value into the sequence of its
 * primitive elements, also called its serial form, while encoding transforms these primitive elements into an actual
 * format representation: JSON string, ProtoBuf ByteArray, in-memory map representation etc.
 *
 * Encoder provides high-level API that operates with basic primitive types, collections
 * and nested structures. Internally, encoder represents output storage and operates with its state
 * and lower level format-specific details.
 *
 * To be more specific, serialization transforms a value into a sequence of "here is an int, here is
 * a double, here a list of strings and here is another object that is a nested int", while encoding
 * transforms this sequence into a format-specific commands such as "insert opening curly bracket
 * for a nested object start, insert a name of the value, and the value separated with colon for an int etc."
 *
 * The symmetric interface for the deserialization process is [Decoder].
 *
 * ### Serialization. Primitives
 *
 * If a class is represented as a single [primitive][PrimitiveKind] value in its serialized form,
 * then one of the `encode*` methods (e.g. [encodeInt]) can be used directly.
 *
 * ### Serialization. Structured types.
 *
 * If a class is represented as a structure or has multiple values in its serialized form,
 * `encode*` methods are not that helpful, because they do not allow working with collection types or establish structure boundaries.
 * All these capabilities are delegated to the [CompositeEncoder] interface with a more specific API surface.
 * To denote a structure start, [beginStructure] should be used.
 * ```
 * // Denote the structure start,
 * val composite = encoder.beginStructure(descriptor)
 * // Encoding all elements within the structure using 'composite'
 * ...
 * // Denote the structure end
 * composite.endStructure(descriptor)
 * ```
 *
 * E.g. if the encoder belongs to JSON format, then [beginStructure] will write an opening bracket
 * (`{` or `[`, depending on the descriptor kind), returning the [CompositeEncoder] that is aware of colon separator,
 * that should be appended between each key-value pair, whilst [CompositeEncoder.endStructure] will write a closing bracket.
 *
 * ### Exception guarantees
 *
 * For the regular exceptions, such as invalid input, conflicting serial names,
 * [SerializationException] can be thrown by any encoder methods.
 * It is recommended to declare a format-specific subclass of [SerializationException] and throw it.
 *
 * ### Exception safety
 *
 * In general, catching [SerializationException] from any of `encode*` methods is not allowed and produces unspecified behaviour.
 * After thrown exception, the current encoder is left in an arbitrary state, no longer suitable for further encoding.
 *
 * ### Format encapsulation
 *
 * For example, for the following serializer:
 * ```
 * class StringHolder(val stringValue: String)
 *
 * object StringPairDeserializer : SerializationStrategy<StringHolder> {
 *    override val descriptor = ...
 *
 *    override fun serializer(encoder: Encoder, value: StringHolder) {
 *        // Denotes start of the structure, StringHolder is not a "plain" data type
 *        val composite = encoder.beginStructure(descriptor)
 *        // Encode the nested string value
 *        composite.encodeStringElement(descriptor, index = 0)
 *        // Denotes end of the structure
 *        composite.endStructure(descriptor)
 *    }
 * }
 * ```
 *
 * This serializer does not know anything about the underlying storage and will work with any properly-implemented encoder.
 * JSON, for example, writes an opening bracket `{` during the `beginStructure` call, writes `stringValue` key along
 * with its value in `encodeStringElement` and writes the closing bracket `}` during the `endStructure`.
 * XML would do roughly the same, but with different separators and structures, while ProtoBuf
 * machinery could be completely different.
 * In any case, all these parsing details are encapsulated by an encoder.
 *
 * ### Encoder implementation.
 *
 * While being strictly typed, an underlying format can transform actual types in the way it wants.
 * For example, a format can support only string types and encode/decode all primitives in a string form:
 * ```
 * StringFormatEncoder : Encoder {
 *
 *     ...
 *     override fun encodeDouble(value: Double) = encodeString(value.toString())
 *     override fun encodeInt(value: Int) = encodeString(value.toString())
 *     ...
 * }
 * ```
 *
 * ### Not stable for inheritance
 *
 * `Encoder` interface is not stable for inheritance in 3rd party libraries, as new methods
 * might be added to this interface or contracts of the existing methods can be changed.
 */
__attribute__((swift_name("Kotlinx_serialization_coreEncoder")))
@protocol Zkbrain_parserKotlinx_serialization_coreEncoder
@required

/**
 * Encodes the beginning of the collection with size [collectionSize] and the given serializer of its type parameters.
 * This method has to be implemented only if you need to know collection size in advance, otherwise, [beginStructure] can be used.
 */
- (id<Zkbrain_parserKotlinx_serialization_coreCompositeEncoder>)beginCollectionDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor collectionSize:(int32_t)collectionSize __attribute__((swift_name("beginCollection(descriptor:collectionSize:)")));

/**
 * Encodes the beginning of the nested structure in a serialized form
 * and returns [CompositeDecoder] responsible for encoding this very structure.
 * E.g the hierarchy:
 * ```
 * class StringHolder(val stringValue: String)
 * class Holder(val stringHolder: StringHolder)
 * ```
 *
 * with the following serialized form in JSON:
 * ```
 * {
 *   "stringHolder" : { "stringValue": "value" }
 * }
 * ```
 *
 * will be roughly represented as the following sequence of calls:
 * ```
 * // Holder serializer
 * fun serialize(encoder: Encoder, value: Holder) {
 *     val composite = encoder.beginStructure(descriptor) // the very first opening bracket '{'
 *     composite.encodeSerializableElement(descriptor, 0, value.stringHolder) // Serialize nested StringHolder
 *     composite.endStructure(descriptor) // The very last closing bracket
 * }
 *
 * // StringHolder serializer
 * fun serialize(encoder: Encoder, value: StringHolder) {
 *     val composite = encoder.beginStructure(descriptor) // One more '{' when the key "stringHolder" is already written
 *     composite.encodeStringElement(descriptor, 0, value.stringValue) // Serialize actual value
 *     composite.endStructure(descriptor) // Closing bracket
 * }
 * ```
 */
- (id<Zkbrain_parserKotlinx_serialization_coreCompositeEncoder>)beginStructureDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor __attribute__((swift_name("beginStructure(descriptor:)")));

/**
 * Encodes a boolean value.
 * Corresponding kind is [PrimitiveKind.BOOLEAN].
 */
- (void)encodeBooleanValue:(BOOL)value __attribute__((swift_name("encodeBoolean(value:)")));

/**
 * Encodes a single byte value.
 * Corresponding kind is [PrimitiveKind.BYTE].
 */
- (void)encodeByteValue:(int8_t)value __attribute__((swift_name("encodeByte(value:)")));

/**
 * Encodes a 16-bit unicode character value.
 * Corresponding kind is [PrimitiveKind.CHAR].
 */
- (void)encodeCharValue:(unichar)value __attribute__((swift_name("encodeChar(value:)")));

/**
 * Encodes a 64-bit IEEE 754 floating point value.
 * Corresponding kind is [PrimitiveKind.DOUBLE].
 */
- (void)encodeDoubleValue:(double)value __attribute__((swift_name("encodeDouble(value:)")));

/**
 * Encodes a enum value that is stored at the [index] in [enumDescriptor] elements collection.
 * Corresponding kind is [SerialKind.ENUM].
 *
 * E.g. for the enum `enum class Letters { A, B, C, D }` and
 * serializable value "C", [encodeEnum] method should be called with `2` as am index.
 *
 * This method does not imply any restrictions on the output format,
 * the format is free to store the enum by its name, index, ordinal or any other
 */
- (void)encodeEnumEnumDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)enumDescriptor index:(int32_t)index __attribute__((swift_name("encodeEnum(enumDescriptor:index:)")));

/**
 * Encodes a 32-bit IEEE 754 floating point value.
 * Corresponding kind is [PrimitiveKind.FLOAT].
 */
- (void)encodeFloatValue:(float)value __attribute__((swift_name("encodeFloat(value:)")));

/**
 * Returns [Encoder] for encoding an underlying type of a value class in an inline manner.
 * [descriptor] describes a serializable value class.
 *
 * Namely, for the `@Serializable @JvmInline value class MyInt(val my: Int)`,
 * the following sequence is used:
 * ```
 * thisEncoder.encodeInline(MyInt.serializer().descriptor).encodeInt(my)
 * ```
 *
 * Current encoder may return any other instance of [Encoder] class, depending on the provided [descriptor].
 * For example, when this function is called on Json encoder with `UInt.serializer().descriptor`, the returned encoder is able
 * to encode unsigned integers.
 *
 * Note that this function returns [Encoder] instead of the [CompositeEncoder]
 * because value classes always have the single property.
 * Calling [Encoder.beginStructure] on returned instance leads to an unspecified behavior and, in general, is prohibited.
 */
- (id<Zkbrain_parserKotlinx_serialization_coreEncoder>)encodeInlineDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor __attribute__((swift_name("encodeInline(descriptor:)")));

/**
 * Encodes a 32-bit integer value.
 * Corresponding kind is [PrimitiveKind.INT].
 */
- (void)encodeIntValue:(int32_t)value __attribute__((swift_name("encodeInt(value:)")));

/**
 * Encodes a 64-bit integer value.
 * Corresponding kind is [PrimitiveKind.LONG].
 */
- (void)encodeLongValue:(int64_t)value __attribute__((swift_name("encodeLong(value:)")));

/**
 * Notifies the encoder that value of a nullable type that is
 * being serialized is not null. It should be called before writing a non-null value
 * of nullable type:
 * ```
 * // Could be String? serialize method
 * if (value != null) {
 *     encoder.encodeNotNullMark()
 *     encoder.encodeStringValue(value)
 * } else {
 *     encoder.encodeNull()
 * }
 * ```
 *
 * This method has a use in highly-performant binary formats and can
 * be safely ignore by most of the regular formats.
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (void)encodeNotNullMark __attribute__((swift_name("encodeNotNullMark()")));

/**
 * Encodes `null` value.
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (void)encodeNull __attribute__((swift_name("encodeNull()")));

/**
 * Encodes the nullable [value] of type [T] by delegating the encoding process to the given [serializer].
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (void)encodeNullableSerializableValueSerializer:(id<Zkbrain_parserKotlinx_serialization_coreSerializationStrategy>)serializer value:(id _Nullable)value __attribute__((swift_name("encodeNullableSerializableValue(serializer:value:)")));

/**
 * Encodes the [value] of type [T] by delegating the encoding process to the given [serializer].
 * For example, `encodeInt` call is equivalent to delegating integer encoding to [Int.serializer][Int.Companion.serializer]:
 * `encodeSerializableValue(Int.serializer())`
 */
- (void)encodeSerializableValueSerializer:(id<Zkbrain_parserKotlinx_serialization_coreSerializationStrategy>)serializer value:(id _Nullable)value __attribute__((swift_name("encodeSerializableValue(serializer:value:)")));

/**
 * Encodes a 16-bit short value.
 * Corresponding kind is [PrimitiveKind.SHORT].
 */
- (void)encodeShortValue:(int16_t)value __attribute__((swift_name("encodeShort(value:)")));

/**
 * Encodes a string value.
 * Corresponding kind is [PrimitiveKind.STRING].
 */
- (void)encodeStringValue:(NSString *)value __attribute__((swift_name("encodeString(value:)")));

/**
 * Context of the current serialization process, including contextual and polymorphic serialization and,
 * potentially, a format-specific configuration.
 */
@property (readonly) Zkbrain_parserKotlinx_serialization_coreSerializersModule *serializersModule __attribute__((swift_name("serializersModule")));
@end


/**
 * Serial descriptor is an inherent property of [KSerializer] that describes the structure of the serializable type.
 * The structure of the serializable type is not only the characteristic of the type itself, but also of the serializer as well,
 * meaning that one type can have multiple descriptors that have completely different structures.
 *
 * For example, the class `class Color(val rgb: Int)` can have multiple serializable representations,
 * such as `{"rgb": 255}`, `"#0000FF"`, `[0, 0, 255]` and `{"red": 0, "green": 0, "blue": 255}`.
 * Representations are determined by serializers, and each such serializer has its own descriptor that identifies
 * each structure in a distinguishable and format-agnostic manner.
 *
 * ### Structure
 * Serial descriptor is identified by its [name][serialName] and consists of a kind, potentially empty set of
 * children elements, and additional metadata.
 *
 * * [serialName] uniquely identifies the descriptor (and the corresponding serializer) for non-generic types.
 *   For generic types, the actual type substitution is omitted from the string representation, and the name
 *   identifies the family of the serializers without type substitutions. However, type substitution is accounted for
 *   in [equals] and [hashCode] operations, meaning that descriptors of generic classes with the same name but different type
 *   arguments are not equal to each other.
 *   [serialName] is typically used to specify the type of the target class during serialization of polymorphic and sealed
 *   classes, for observability and diagnostics.
 * * [Kind][SerialKind] defines what this descriptor represents: primitive, enum, object, collection, etc.
 * * Children elements are represented as serial descriptors as well and define the structure of the type's elements.
 * * Metadata carries additional information, such as [nullability][nullable], [optionality][isElementOptional]
 *   and [serial annotations][getElementAnnotations].
 *
 * ### Usages
 * There are two general usages of the descriptors: THE serialization process and serialization introspection.
 *
 * #### Serialization
 * Serial descriptor is used as a bridge between decoders/encoders and serializers.
 * When asking for a next element, the serializer provides an expected descriptor to the decoder, and,
 * based on the descriptor content, the decoder decides how to parse its input.
 * In JSON, for example, when the encoder is asked to encode the next element and this element
 * is a subtype of [List], the encoder receives a descriptor with [StructureKind.LIST] and, based on that,
 * first writes an opening square bracket before writing the content of the list.
 *
 * Serial descriptor _encapsulates_ the structure of the data, so serializers can be free from
 * format-specific details. `ListSerializer` knows nothing about JSON and square brackets, providing
 * only the structure of the data and delegating encoding decision to the format itself.
 *
 * #### Introspection
 * Another usage of a serial descriptor is type introspection without its serialization.
 * Introspection can be used to check whether the given serializable class complies the
 * corresponding scheme and to generate JSON or ProtoBuf schema from the given class.
 *
 * ### Indices
 * Serial descriptor API operates with children indices.
 * For the fixed-size structures, such as regular classes, index is represented by a value in
 * the range from zero to [elementsCount] and represent and index of the property in this class.
 * Consequently, primitives do not have children and their element count is zero.
 *
 * For collections and maps indices do not have a fixed bound. Regular collections descriptors usually
 * have one element (`T`, maps have two, one for keys and one for values), but potentially unlimited
 * number of actual children values. Valid indices range is not known statically,
 * and implementations of such a descriptor should provide consistent and unbounded names and indices.
 *
 * In practice, for regular classes it is allowed to invoke `getElement*(index)` methods
 * with an index from `0` to [elementsCount] range and the element at the particular index corresponds to the
 * serializable property at the given position.
 * For collections and maps, index parameter for `getElement*(index)` methods is effectively bounded
 * by the maximal number of collection/map elements.
 *
 * ### Thread-safety and mutability
 * Serial descriptor implementation should be immutable and, thus, thread-safe.
 *
 * ### Equality and caching
 * Serial descriptor can be used as a unique identifier for format-specific data or schemas and
 * this implies the following restrictions on its `equals` and `hashCode`:
 *
 * An [equals] implementation should use both [serialName] and elements structure.
 * Comparing [elementDescriptors] directly is discouraged,
 * because it may cause a stack overflow error, e.g., if a serializable class `T` contains elements of type `T`.
 * To avoid it, a serial descriptor implementation should compare only descriptors
 * of class' type parameters, in a way that `serializer<Box<Int>>().descriptor != serializer<Box<String>>().descriptor`.
 * If type parameters are equal, descriptor structure should be compared by using children elements
 * descriptors' [serialName]s, which correspond to class names
 * (do not confuse with elements' own names, which correspond to properties' names); and/or other [SerialDescriptor]
 * properties, such as [kind].
 * An example of [equals] implementation:
 * ```
 * if (this === other) return true
 * if (other::class != this::class) return false
 * if (serialName != other.serialName) return false
 * if (!typeParametersAreEqual(other)) return false
 * if (this.elementDescriptors().map { it.serialName } != other.elementDescriptors().map { it.serialName }) return false
 * return true
 * ```
 *
 * [hashCode] implementation should use the same properties for computing the result.
 *
 * ### User-defined serial descriptors
 * The best way to define a custom descriptor is to use [buildClassSerialDescriptor] builder function, where
 * for each serializable property the corresponding element is declared.
 *
 * Example:
 * ```
 * // Class with custom serializer and custom serial descriptor
 * class Data(
 *     val intField: Int, // This field is ignored by custom serializer
 *     val longField: Long, // This field is written as long, but in serialized form is named as "_longField"
 *     val stringList: List<String> // This field is written as regular list of strings
 * )
 *
 * // Descriptor for such class:
 * buildClassSerialDescriptor("my.package.Data") {
 *     // intField is deliberately ignored by serializer -- not present in the descriptor as well
 *     element<Long>("_longField") // longField is named as _longField
 *     element("stringField", listSerialDescriptor<String>())
 * }
 *
 * // Example of 'serialize' function for such descriptor
 * override fun serialize(encoder: Encoder, value: Data) {
 *     encoder.encodeStructure(descriptor) {
 *         encodeLongElement(descriptor, 0, value.longField) // Will be written as "_longField" because descriptor's child at index 0 says so
 *         encodeSerializableElement(descriptor, 1, ListSerializer(String.serializer()), value.stringList)
 *     }
 * }
 * ```
 *
 * For classes that are represented as a single primitive value, [PrimitiveSerialDescriptor] builder function can be used instead.
 *
 * ### Consistency violations
 * An implementation of [SerialDescriptor] should be consistent with the implementation of the corresponding [KSerializer].
 * Yet it is not type-checked statically, thus making it possible to declare a non-consistent implementation of descriptor and serializer.
 * In such cases, the behavior of an underlying format is unspecified and may lead to both runtime errors and encoding of
 * corrupted data that is impossible to decode back.
 *
 * ### Not for implementation
 *
 * `SerialDescriptor` interface should not be implemented in 3rd party libraries, as new methods
 * might be added to this interface when kotlinx.serialization adds support for new Kotlin features.
 * This interface is safe to use and construct via [buildClassSerialDescriptor], [PrimitiveSerialDescriptor], and `SerialDescriptor` factory function.
 *
 * @note annotations
 *   kotlin.SubclassOptInRequired(markerClass=[NormalClass(value=kotlinx/serialization/SealedSerializationApi)])
*/
__attribute__((swift_name("Kotlinx_serialization_coreSerialDescriptor")))
@protocol Zkbrain_parserKotlinx_serialization_coreSerialDescriptor
@required

/**
 * Returns serial annotations of the child element at the given [index].
 * This method differs from `getElementDescriptor(index).annotations` by reporting only
 * element-specific annotations:
 * ```
 * @Serializable
 * @OnClassSerialAnnotation
 * class Nested(...)
 *
 * @Serializable
 * class Outer(@OnPropertySerialAnnotation val nested: Nested)
 *
 * val outerDescriptor = Outer.serializer().descriptor
 *
 * outerDescriptor.getElementAnnotations(0) // Returns [@OnPropertySerialAnnotation]
 * outerDescriptor.getElementDescriptor(0).annotations // Returns [@OnClassSerialAnnotation]
 * ```
 * Only annotations marked with [SerialInfo] are added to the resulting list.
 *
 * @throws IndexOutOfBoundsException for an illegal [index] values.
 * @throws IllegalStateException if the current descriptor does not support children elements (e.g. is a primitive).
 */
- (NSArray<id<Zkbrain_parserKotlinAnnotation>> *)getElementAnnotationsIndex:(int32_t)index __attribute__((swift_name("getElementAnnotations(index:)")));

/**
 * Retrieves the descriptor of the child element for the given [index].
 * For the property of type `T` on the position `i`, `getElementDescriptor(i)` yields the same result
 * as for `T.serializer().descriptor`, if the serializer for this property is not explicitly overridden
 * with `@Serializable(with = ...`)`, [Polymorphic] or [Contextual].
 * This method can be used to completely introspect the type that the current descriptor describes.
 *
 * Example:
 * ```
 * @Serializable
 * @OnClassSerialAnnotation
 * class Nested(...)
 *
 * @Serializable
 * class Outer(val nested: Nested)
 *
 * val outerDescriptor = Outer.serializer().descriptor
 *
 * outerDescriptor.getElementDescriptor(0).serialName // Returns "Nested"
 * outerDescriptor.getElementDescriptor(0).annotations // Returns [@OnClassSerialAnnotation]
 * ```
 *
 * @throws IndexOutOfBoundsException for illegal [index] values.
 * @throws IllegalStateException if the current descriptor does not support children elements (e.g. is a primitive).
 */
- (id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)getElementDescriptorIndex:(int32_t)index __attribute__((swift_name("getElementDescriptor(index:)")));

/**
 * Returns an index in the children list of the given element by its name or [CompositeDecoder.UNKNOWN_NAME]
 * if there is no such element.
 * The resulting index, if it is not [CompositeDecoder.UNKNOWN_NAME], is guaranteed to be usable with [getElementName].
 *
 * Example:
 *
 * ```
 * @Serializable
 * class User(val name: String, val alias: String?)
 *
 * val userDescriptor = User.serializer().descriptor
 *
 * userDescriptor.getElementIndex("name") // Returns 0
 * userDescriptor.getElementIndex("alias") // Returns 1
 * userDescriptor.getElementIndex("lastName") // Returns CompositeDecoder.UNKNOWN_NAME = -3
 * ```
 */
- (int32_t)getElementIndexName:(NSString *)name __attribute__((swift_name("getElementIndex(name:)")));

/**
 * Returns a positional name of the child at the given [index].
 * Positional name represents a corresponding property name in the class, associated with
 * the current descriptor.
 *
 * Do not confuse with [serialName], which returns class name:
 *
 * ```
 * package my.app
 *
 * @Serializable
 * class User(val name: String)
 *
 * val userDescriptor = User.serializer().descriptor
 *
 * userDescriptor.serialName // Returns "my.app.User"
 * userDescriptor.getElementName(0) // Returns "name"
 * ```
 *
 * @throws IndexOutOfBoundsException for an illegal [index] values.
 * @throws IllegalStateException if the current descriptor does not support children elements (e.g. is a primitive)
 */
- (NSString *)getElementNameIndex:(int32_t)index __attribute__((swift_name("getElementName(index:)")));

/**
 * Whether the element at the given [index] is optional (can be absent in serialized form).
 * For generated descriptors, all elements that have a corresponding default parameter value are
 * marked as optional. Custom serializers can treat optional values in a serialization-specific manner
 * without a default parameters constraint.
 *
 * Example of optionality:
 * ```
 * @Serializable
 * class Holder(
 *     val a: Int, // isElementOptional(0) == false
 *     val b: Int?, // isElementOptional(1) == false
 *     val c: Int? = null, // isElementOptional(2) == true
 *     val d: List<Int>, // isElementOptional(3) == false
 *     val e: List<Int> = listOf(1), // isElementOptional(4) == true
 * )
 * ```
 * Returns `false` for valid indices of collections, maps, and enums.
 *
 * @throws IndexOutOfBoundsException for an illegal [index] values.
 * @throws IllegalStateException if the current descriptor does not support children elements (e.g. is a primitive).
 */
- (BOOL)isElementOptionalIndex:(int32_t)index __attribute__((swift_name("isElementOptional(index:)")));

/**
 * Returns serial annotations of the associated class.
 * Serial annotations can be used to specify additional metadata that may be used during serialization.
 * Only annotations marked with [SerialInfo] are added to the resulting list.
 *
 * Do not confuse with [getElementAnnotations]:
 * ```
 * @Serializable
 * @OnClassSerialAnnotation
 * class Nested(...)
 *
 * @Serializable
 * class Outer(@OnPropertySerialAnnotation val nested: Nested)
 *
 * val outerDescriptor = Outer.serializer().descriptor
 *
 * outerDescriptor.getElementAnnotations(0) // Returns [@OnPropertySerialAnnotation]
 * outerDescriptor.getElementDescriptor(0).annotations // Returns [@OnClassSerialAnnotation]
 * ```
 */
@property (readonly) NSArray<id<Zkbrain_parserKotlinAnnotation>> *annotations __attribute__((swift_name("annotations")));

/**
 * The number of elements this descriptor describes, besides from the class itself.
 * [elementsCount] describes the number of **semantic** elements, not the number
 * of actual fields/properties in the serialized form, even though they frequently match.
 *
 * For example, for the following class
 * `class Complex(val real: Long, val imaginary: Long)` the corresponding descriptor
 * and the serialized form both have two elements, while for `List<Int>`
 * the corresponding descriptor has a single element (`IntDescriptor`, the type of list element),
 * but from zero up to `Int.MAX_VALUE` values in the serialized form:
 *
 * ```
 * @Serializable
 * class Complex(val real: Long, val imaginary: Long)
 *
 * Complex.serializer().descriptor.elementsCount // Returns 2
 *
 * @Serializable
 * class OuterList(val list: List<Int>)
 *
 * OuterList.serializer().descriptor.getElementDescriptor(0).elementsCount // Returns 1
 * ```
 */
@property (readonly) int32_t elementsCount __attribute__((swift_name("elementsCount")));

/**
 * Returns `true` if this descriptor describes a serializable value class which underlying value
 * is serialized directly.
 *
 * This property is true for serializable `@JvmInline value` classes:
 * ```
 * @Serializable
 * class User(val name: Name)
 *
 * @Serializable
 * @JvmInline
 * value class Name(val value: String)
 *
 * User.serializer().descriptor.isInline // false
 * User.serializer().descriptor.getElementDescriptor(0).isInline // true
 * Name.serializer().descriptor.isInline // true
 * ```
 */
@property (readonly) BOOL isInline __attribute__((swift_name("isInline")));

/**
 * Whether the descriptor describes a nullable type.
 * Returns `true` if associated serializer can serialize/deserialize nullable elements of the described type.
 *
 * Example:
 *
 * ```
 * @Serializable
 * class User(val name: String, val alias: String?)
 *
 * val userDescriptor = User.serializer().descriptor
 *
 * userDescriptor.isNullable // Returns false
 * userDescriptor.getElementDescriptor(0).isNullable // Returns false
 * userDescriptor.getElementDescriptor(1).isNullable // Returns true
 * ```
 */
@property (readonly) BOOL isNullable __attribute__((swift_name("isNullable")));

/**
 * The kind of the serialized form that determines **the shape** of the serialized data.
 * Formats use serial kind to add and parse serializer-agnostic metadata to the result.
 *
 * For example, JSON format wraps [classes][StructureKind.CLASS] and [StructureKind.MAP] into
 * brackets, while ProtoBuf just serialize these types in separate ways.
 *
 * Kind should be consistent with the implementation, for example, if it is a [primitive][PrimitiveKind],
 * then its element count should be zero and vice versa.
 *
 * Example of introspecting kinds:
 *
 * ```
 * @Serializable
 * class User(val name: String)
 *
 * val userDescriptor = User.serializer().descriptor
 *
 * userDescriptor.kind // Returns StructureKind.CLASS
 * userDescriptor.getElementDescriptor(0).kind // Returns PrimitiveKind.STRING
 * ```
 */
@property (readonly) Zkbrain_parserKotlinx_serialization_coreSerialKind *kind __attribute__((swift_name("kind")));

/**
 * Serial name of the descriptor that identifies a pair of the associated serializer and target class.
 *
 * For generated and default serializers, the serial name is equal to the corresponding class's fully qualified name
 * or, if overridden, [SerialName].
 * Custom serializers should provide a unique serial name that identifies both the serializable class and
 * the serializer itself, ignoring type arguments if they are present, for example: `my.package.LongAsTrimmedString`.
 *
 * Do not confuse with [getElementName], which returns property name:
 *
 * ```
 * package my.app
 *
 * @Serializable
 * class User(val name: String)
 *
 * val userDescriptor = User.serializer().descriptor
 *
 * userDescriptor.serialName // Returns "my.app.User"
 * userDescriptor.getElementName(0) // Returns "name"
 * ```
 */
@property (readonly) NSString *serialName __attribute__((swift_name("serialName")));
@end


/**
 * Decoder is a core deserialization primitive that encapsulates the knowledge of the underlying
 * format and an underlying storage, exposing only structural methods to the deserializer, making it completely
 * format-agnostic. Deserialization process takes a decoder and asks him for a sequence of primitive elements,
 * defined by a deserializer serial form, while decoder knows how to retrieve these primitive elements from an actual format
 * representations.
 *
 * Decoder provides high-level API that operates with basic primitive types, collections
 * and nested structures. Internally, the decoder represents input storage, and operates with its state
 * and lower level format-specific details.
 *
 * To be more specific, serialization asks a decoder for a sequence of "give me an int, give me
 * a double, give me a list of strings and give me another object that is a nested int", while decoding
 * transforms this sequence into a format-specific commands such as "parse the part of the string until the next quotation mark
 * as an int to retrieve an int, parse everything within the next curly braces to retrieve elements of a nested object etc."
 *
 * The symmetric interface for the serialization process is [Encoder].
 *
 * ### Deserialization. Primitives
 *
 * If a class is represented as a single [primitive][PrimitiveKind] value in its serialized form,
 * then one of the `decode*` methods (e.g. [decodeInt]) can be used directly.
 *
 * ### Deserialization. Structured types
 *
 * If a class is represented as a structure or has multiple values in its serialized form,
 * `decode*` methods are not that helpful, because format may not require a strict order of data
 * (e.g. JSON or XML), do not allow working with collection types or establish structure boundaries.
 * All these capabilities are delegated to the [CompositeDecoder] interface with a more specific API surface.
 * To denote a structure start, [beginStructure] should be used.
 * ```
 * // Denote the structure start,
 * val composite = decoder.beginStructure(descriptor)
 * // Decode all elements within the structure using 'composite'
 * ...
 * // Denote the structure end
 * composite.endStructure(descriptor)
 * ```
 *
 * E.g. if the decoder belongs to JSON format, then [beginStructure] will parse an opening bracket
 * (`{` or `[`, depending on the descriptor kind), returning the [CompositeDecoder] that is aware of colon separator,
 * that should be read after each key-value pair, whilst [CompositeDecoder.endStructure] will parse a closing bracket.
 *
 * ### Exception guarantees
 *
 * For the regular exceptions, such as invalid input, missing control symbols or attributes, and unknown symbols,
 * [SerializationException] can be thrown by any decoder methods. It is recommended to declare a format-specific
 * subclass of [SerializationException] and throw it.
 *
 * ### Exception safety
 *
 * In general, catching [SerializationException] from any of `decode*` methods is not allowed and produces unspecified behavior.
 * After thrown exception, the current decoder is left in an arbitrary state, no longer suitable for further decoding.
 *
 * ### Format encapsulation
 *
 * For example, for the following deserializer:
 * ```
 * class StringHolder(val stringValue: String)
 *
 * object StringPairDeserializer : DeserializationStrategy<StringHolder> {
 *    override val descriptor = ...
 *
 *    override fun deserializer(decoder: Decoder): StringHolder {
 *        // Denotes start of the structure, StringHolder is not a "plain" data type
 *        val composite = decoder.beginStructure(descriptor)
 *        if (composite.decodeElementIndex(descriptor) != 0)
 *            throw MissingFieldException("Field 'stringValue' is missing")
 *        // Decode the nested string value
 *        val value = composite.decodeStringElement(descriptor, index = 0)
 *        // Denotes end of the structure
 *        composite.endStructure(descriptor)
 *    }
 * }
 * ```
 *
 * This deserializer does not know anything about the underlying data and will work with any properly-implemented decoder.
 * JSON, for example, parses an opening bracket `{` during the `beginStructure` call, checks that the next key
 * after this bracket is `stringValue` (using the descriptor), returns the value after the colon as string value
 * and parses closing bracket `}` during the `endStructure`.
 * XML would do roughly the same, but with different separators and parsing structures, while ProtoBuf
 * machinery could be completely different.
 * In any case, all these parsing details are encapsulated by a decoder.
 *
 * ### Decoder implementation
 *
 * While being strictly typed, an underlying format can transform actual types in the way it wants.
 * For example, a format can support only string types and encode/decode all primitives in a string form:
 * ```
 * StringFormatDecoder : Decoder {
 *
 *     ...
 *     override fun decodeDouble(): Double = decodeString().toDouble()
 *     override fun decodeInt(): Int = decodeString().toInt()
 *     ...
 * }
 * ```
 *
 * ### Not stable for inheritance
 *
 * `Decoder` interface is not stable for inheritance in 3rd-party libraries, as new methods
 * might be added to this interface or contracts of the existing methods can be changed.
 */
__attribute__((swift_name("Kotlinx_serialization_coreDecoder")))
@protocol Zkbrain_parserKotlinx_serialization_coreDecoder
@required

/**
 * Decodes the beginning of the nested structure in a serialized form
 * and returns [CompositeDecoder] responsible for decoding this very structure.
 *
 * Typically, classes, collections and maps are represented as a nested structure in a serialized form.
 * E.g. the following JSON
 * ```
 * {
 *     "a": 2,
 *     "b": { "nested": "c" }
 *     "c": [1, 2, 3],
 *     "d": null
 * }
 * ```
 * has three nested structures: the very beginning of the data, "b" value and "c" value.
 */
- (id<Zkbrain_parserKotlinx_serialization_coreCompositeDecoder>)beginStructureDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor __attribute__((swift_name("beginStructure(descriptor:)")));

/**
 * Decodes a boolean value.
 * Corresponding kind is [PrimitiveKind.BOOLEAN].
 */
- (BOOL)decodeBoolean __attribute__((swift_name("decodeBoolean()")));

/**
 * Decodes a single byte value.
 * Corresponding kind is [PrimitiveKind.BYTE].
 */
- (int8_t)decodeByte __attribute__((swift_name("decodeByte()")));

/**
 * Decodes a 16-bit unicode character value.
 * Corresponding kind is [PrimitiveKind.CHAR].
 */
- (unichar)decodeChar __attribute__((swift_name("decodeChar()")));

/**
 * Decodes a 64-bit IEEE 754 floating point value.
 * Corresponding kind is [PrimitiveKind.DOUBLE].
 */
- (double)decodeDouble __attribute__((swift_name("decodeDouble()")));

/**
 * Decodes a enum value and returns its index in [enumDescriptor] elements collection.
 * Corresponding kind is [SerialKind.ENUM].
 *
 * E.g. for the enum `enum class Letters { A, B, C, D }` and
 * underlying input "C", [decodeEnum] method should return `2` as a result.
 *
 * This method does not imply any restrictions on the input format,
 * the format is free to store the enum by its name, index, ordinal or any other enum representation.
 */
- (int32_t)decodeEnumEnumDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)enumDescriptor __attribute__((swift_name("decodeEnum(enumDescriptor:)")));

/**
 * Decodes a 32-bit IEEE 754 floating point value.
 * Corresponding kind is [PrimitiveKind.FLOAT].
 */
- (float)decodeFloat __attribute__((swift_name("decodeFloat()")));

/**
 * Returns [Decoder] for decoding an underlying type of a value class in an inline manner.
 * [descriptor] describes a target value class.
 *
 * Namely, for the `@Serializable @JvmInline value class MyInt(val my: Int)`, the following sequence is used:
 * ```
 * thisDecoder.decodeInline(MyInt.serializer().descriptor).decodeInt()
 * ```
 *
 * Current decoder may return any other instance of [Decoder] class, depending on the provided [descriptor].
 * For example, when this function is called on `Json` decoder with
 * `UInt.serializer().descriptor`, the returned decoder is able to decode unsigned integers.
 *
 * Note that this function returns [Decoder] instead of the [CompositeDecoder]
 * because value classes always have the single property.
 *
 * Calling [Decoder.beginStructure] on returned instance leads to an unspecified behavior and, in general, is prohibited.
 */
- (id<Zkbrain_parserKotlinx_serialization_coreDecoder>)decodeInlineDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor __attribute__((swift_name("decodeInline(descriptor:)")));

/**
 * Decodes a 32-bit integer value.
 * Corresponding kind is [PrimitiveKind.INT].
 */
- (int32_t)decodeInt __attribute__((swift_name("decodeInt()")));

/**
 * Decodes a 64-bit integer value.
 * Corresponding kind is [PrimitiveKind.LONG].
 */
- (int64_t)decodeLong __attribute__((swift_name("decodeLong()")));

/**
 * Returns `true` if the current value in decoder is not null, false otherwise.
 * This method is usually used to decode potentially nullable data:
 * ```
 * // Could be String? deserialize() method
 * public fun deserialize(decoder: Decoder): String? {
 *     if (decoder.decodeNotNullMark()) {
 *         return decoder.decodeString()
 *     } else {
 *         return decoder.decodeNull()
 *     }
 * }
 * ```
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (BOOL)decodeNotNullMark __attribute__((swift_name("decodeNotNullMark()")));

/**
 * Decodes the `null` value and returns it.
 *
 * It is expected that `decodeNotNullMark` was called
 * prior to `decodeNull` invocation and the case when it returned `true` was handled.
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (Zkbrain_parserKotlinNothing * _Nullable)decodeNull __attribute__((swift_name("decodeNull()")));

/**
 * Decodes the nullable value of type [T] by delegating the decoding process to the given [deserializer].
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (id _Nullable)decodeNullableSerializableValueDeserializer:(id<Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy>)deserializer __attribute__((swift_name("decodeNullableSerializableValue(deserializer:)")));

/**
 * Decodes the value of type [T] by delegating the decoding process to the given [deserializer].
 * For example, `decodeInt` call is equivalent to delegating integer decoding to [Int.serializer][Int.Companion.serializer]:
 * `decodeSerializableValue(Int.serializer())`
 */
- (id _Nullable)decodeSerializableValueDeserializer:(id<Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy>)deserializer __attribute__((swift_name("decodeSerializableValue(deserializer:)")));

/**
 * Decodes a 16-bit short value.
 * Corresponding kind is [PrimitiveKind.SHORT].
 */
- (int16_t)decodeShort __attribute__((swift_name("decodeShort()")));

/**
 * Decodes a string value.
 * Corresponding kind is [PrimitiveKind.STRING].
 */
- (NSString *)decodeString __attribute__((swift_name("decodeString()")));

/**
 * Context of the current serialization process, including contextual and polymorphic serialization and,
 * potentially, a format-specific configuration.
 */
@property (readonly) Zkbrain_parserKotlinx_serialization_coreSerializersModule *serializersModule __attribute__((swift_name("serializersModule")));
@end


/**
 * Class representing single JSON element.
 * Can be [JsonPrimitive], [JsonArray] or [JsonObject].
 *
 * [JsonElement.toString] properly prints JSON tree as valid JSON, taking into account quoted values and primitives.
 * Whole hierarchy is serializable, but only when used with [Json] as [JsonElement] is purely JSON-specific structure
 * which has a meaningful schemaless semantics only for JSON.
 *
 * The whole hierarchy is [serializable][Serializable] only by [Json] format.
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_jsonJsonElement.Companion")))
@interface Zkbrain_parserKotlinx_serialization_jsonJsonElementCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_jsonJsonElementCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Class representing single JSON element.
 * Can be [JsonPrimitive], [JsonArray] or [JsonObject].
 *
 * [JsonElement.toString] properly prints JSON tree as valid JSON, taking into account quoted values and primitives.
 * Whole hierarchy is serializable, but only when used with [Json] as [JsonElement] is purely JSON-specific structure
 * which has a meaningful schemaless semantics only for JSON.
 *
 * The whole hierarchy is [serializable][Serializable] only by [Json] format.
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * Class representing single JSON element.
 * Can be [JsonPrimitive], [JsonArray] or [JsonObject].
 *
 * [JsonElement.toString] properly prints JSON tree as valid JSON, taking into account quoted values and primitives.
 * Whole hierarchy is serializable, but only when used with [Json] as [JsonElement] is purely JSON-specific structure
 * which has a meaningful schemaless semantics only for JSON.
 *
 * The whole hierarchy is [serializable][Serializable] only by [Json] format.
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end

__attribute__((swift_name("OkioIOException")))
@interface Zkbrain_parserOkioIOException : Zkbrain_parserKotlinException
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (instancetype)initWithMessage:(NSString * _Nullable)message __attribute__((swift_name("init(message:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithMessage:(NSString * _Nullable)message cause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(message:cause:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithCause:(Zkbrain_parserKotlinThrowable * _Nullable)cause __attribute__((swift_name("init(cause:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OkioFileSystem.Companion")))
@interface Zkbrain_parserOkioFileSystemCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserOkioFileSystemCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) Zkbrain_parserOkioFileSystem *SYSTEM __attribute__((swift_name("SYSTEM")));
@property (readonly) Zkbrain_parserOkioPath *SYSTEM_TEMPORARY_DIRECTORY __attribute__((swift_name("SYSTEM_TEMPORARY_DIRECTORY")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * The current process's host file system. Use this instance directly, or dependency inject a
 * [FileSystem] to make code testable.
 */
@end

__attribute__((swift_name("OkioSink")))
@protocol Zkbrain_parserOkioSink <Zkbrain_parserOkioCloseable>
@required

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)flushAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("flush()")));
- (Zkbrain_parserOkioTimeout *)timeout __attribute__((swift_name("timeout()")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)writeSource:(Zkbrain_parserOkioBuffer *)source byteCount:(int64_t)byteCount error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("write(source:byteCount:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OkioPath")))
@interface Zkbrain_parserOkioPath : Zkbrain_parserBase <Zkbrain_parserKotlinComparable>
@property (class, readonly, getter=companion) Zkbrain_parserOkioPathCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) BOOL isAbsolute __attribute__((swift_name("isAbsolute")));
@property (readonly) BOOL isRelative __attribute__((swift_name("isRelative")));
@property (readonly) BOOL isRoot __attribute__((swift_name("isRoot")));
@property (readonly) NSString *name __attribute__((swift_name("name")));
@property (readonly) Zkbrain_parserOkioByteString *nameBytes __attribute__((swift_name("nameBytes")));
@property (readonly) Zkbrain_parserOkioPath * _Nullable parent __attribute__((swift_name("parent")));
@property (readonly) Zkbrain_parserOkioPath * _Nullable root __attribute__((swift_name("root")));
@property (readonly) NSArray<NSString *> *segments __attribute__((swift_name("segments")));
@property (readonly) NSArray<Zkbrain_parserOkioByteString *> *segmentsBytes __attribute__((swift_name("segmentsBytes")));
@property (readonly) id _Nullable volumeLetter __attribute__((swift_name("volumeLetter")));
- (int32_t)compareToOther:(Zkbrain_parserOkioPath *)other __attribute__((swift_name("compareTo(other:)")));
- (Zkbrain_parserOkioPath *)divChild:(NSString *)child __attribute__((swift_name("div(child:)")));
- (Zkbrain_parserOkioPath *)divChild_:(Zkbrain_parserOkioByteString *)child __attribute__((swift_name("div(child_:)")));
- (Zkbrain_parserOkioPath *)divChild__:(Zkbrain_parserOkioPath *)child __attribute__((swift_name("div(child__:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (Zkbrain_parserOkioPath *)normalized __attribute__((swift_name("normalized()")));
- (Zkbrain_parserOkioPath *)relativeToOther:(Zkbrain_parserOkioPath *)other __attribute__((swift_name("relativeTo(other:)")));
- (Zkbrain_parserOkioPath *)resolveChild:(NSString *)child normalize:(BOOL)normalize __attribute__((swift_name("resolve(child:normalize:)")));
- (Zkbrain_parserOkioPath *)resolveChild:(Zkbrain_parserOkioByteString *)child normalize_:(BOOL)normalize __attribute__((swift_name("resolve(child:normalize_:)")));
- (Zkbrain_parserOkioPath *)resolveChild:(Zkbrain_parserOkioPath *)child normalize__:(BOOL)normalize __attribute__((swift_name("resolve(child:normalize__:)")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((swift_name("KotlinSequence")))
@protocol Zkbrain_parserKotlinSequence
@required
- (id<Zkbrain_parserKotlinIterator>)iterator __attribute__((swift_name("iterator()")));
@end


/**
 * Description of a file or another object referenced by a path.
 *
 * In simple use a file system is a mechanism for organizing files and directories on a local
 * storage device. In practice file systems are more capable and their contents more varied. For
 * example, a path may refer to:
 *
 *  * An operating system process that consumes data, produces data, or both. For example, reading
 *    from the `/dev/urandom` file on Linux returns a unique sequence of pseudorandom bytes to each
 *    reader.
 *
 *  * A stream that connects a pair of programs together. A pipe is a special file that a producing
 *    program writes to and a consuming program reads from. Both programs operate concurrently. The
 *    size of a pipe is not well defined: the writer can write as much data as the reader is able to
 *    read.
 *
 *  * A file on a remote file system. The performance and availability of remote files may be quite
 *    different from that of local files!
 *
 *  * A symbolic link (symlink) to another path. When attempting to access this path the file system
 *    will follow the link and return data from the target path.
 *
 *  * The same content as another path without a symlink. On UNIX file systems an inode is an
 *    anonymous handle to a file's content, and multiple paths may target the same inode without any
 *    other relationship to one another. A consequence of this design is that a directory with three
 *    1 GiB files may only need 1 GiB on the storage device.
 *
 * This class does not attempt to model these rich file system features! It exposes a limited view
 * useful for programs with only basic file system needs. Be cautious of the potential consequences
 * of special files when writing programs that operate on a file system.
 *
 * File metadata is subject to change, and code that operates on file systems should defend against
 * changes to the file that occur between reading metadata and subsequent operations.
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OkioFileMetadata")))
@interface Zkbrain_parserOkioFileMetadata : Zkbrain_parserBase
@property (readonly) Zkbrain_parserLong * _Nullable createdAtMillis __attribute__((swift_name("createdAtMillis")));
@property (readonly) NSDictionary<id<Zkbrain_parserKotlinKClass>, id> *extras __attribute__((swift_name("extras")));
@property (readonly) BOOL isDirectory __attribute__((swift_name("isDirectory")));
@property (readonly) BOOL isRegularFile __attribute__((swift_name("isRegularFile")));
@property (readonly) Zkbrain_parserLong * _Nullable lastAccessedAtMillis __attribute__((swift_name("lastAccessedAtMillis")));
@property (readonly) Zkbrain_parserLong * _Nullable lastModifiedAtMillis __attribute__((swift_name("lastModifiedAtMillis")));
@property (readonly) Zkbrain_parserLong * _Nullable size __attribute__((swift_name("size")));
@property (readonly) Zkbrain_parserOkioPath * _Nullable symlinkTarget __attribute__((swift_name("symlinkTarget")));
- (instancetype)initWithIsRegularFile:(BOOL)isRegularFile isDirectory:(BOOL)isDirectory symlinkTarget:(Zkbrain_parserOkioPath * _Nullable)symlinkTarget size:(Zkbrain_parserLong * _Nullable)size createdAtMillis:(Zkbrain_parserLong * _Nullable)createdAtMillis lastModifiedAtMillis:(Zkbrain_parserLong * _Nullable)lastModifiedAtMillis lastAccessedAtMillis:(Zkbrain_parserLong * _Nullable)lastAccessedAtMillis extras:(NSDictionary<id<Zkbrain_parserKotlinKClass>, id> *)extras __attribute__((swift_name("init(isRegularFile:isDirectory:symlinkTarget:size:createdAtMillis:lastModifiedAtMillis:lastAccessedAtMillis:extras:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserOkioFileMetadata *)doCopyIsRegularFile:(BOOL)isRegularFile isDirectory:(BOOL)isDirectory symlinkTarget:(Zkbrain_parserOkioPath * _Nullable)symlinkTarget size:(Zkbrain_parserLong * _Nullable)size createdAtMillis:(Zkbrain_parserLong * _Nullable)createdAtMillis lastModifiedAtMillis:(Zkbrain_parserLong * _Nullable)lastModifiedAtMillis lastAccessedAtMillis:(Zkbrain_parserLong * _Nullable)lastAccessedAtMillis extras:(NSDictionary<id<Zkbrain_parserKotlinKClass>, id> *)extras __attribute__((swift_name("doCopy(isRegularFile:isDirectory:symlinkTarget:size:createdAtMillis:lastModifiedAtMillis:lastAccessedAtMillis:extras:)")));

/** Returns extra metadata of type [type], or null if no such metadata is held. */
- (id _Nullable)extraType:(id<Zkbrain_parserKotlinKClass>)type __attribute__((swift_name("extra(type:)")));
- (NSString *)description __attribute__((swift_name("description()")));

/**
 * The system time of the host computer when this file was created, if the host file system
 * supports this feature. This is typically available on Windows NTFS file systems and not
 * available on UNIX or Windows FAT file systems.
 */

/**
 * Additional file system-specific metadata organized by the class of that metadata. File systems
 * may use this to include information like permissions, content-type, or linked applications.
 *
 * Values in this map should be instances of immutable classes. Keys should be the types of those
 * classes.
 */

/**
 * True if the path refers to a directory that contains 0 or more child paths.
 *
 * Note that a path does not need to be a directory for [FileSystem.list] to return successfully.
 * For example, mounted storage devices may have child files, but do not identify themselves as
 * directories.
 */

/** True if this file is a container of bytes. If this is true, then [size] is non-null. */

/**
 * The system time of the host computer when this file was most recently read or written.
 *
 * Note that the accuracy of the returned time may be much more coarse than its precision. In
 * particular, this value is expressed with millisecond precision but may be accessed at
 * second- or day-accuracy only.
 */

/**
 * The system time of the host computer when this file was most recently written.
 *
 * Note that the accuracy of the returned time may be much more coarse than its precision. In
 * particular, this value is expressed with millisecond precision but may be accessed at
 * second- or day-accuracy only.
 */

/**
 * The number of bytes readable from this file. The amount of storage resources consumed by this
 * file may be larger (due to block size overhead, redundant copies for RAID, etc.), or smaller
 * (due to file system compression, shared inodes, etc).
 */

/**
 * The absolute or relative path that this file is a symlink to, or null if this is not a symlink.
 * If this is a relative path, it is relative to the source file's parent directory.
 */
@end


/**
 * An open file for reading and writing; using either streaming and random access.
 *
 * Use [read] and [write] to perform one-off random-access reads and writes. Use [source], [sink],
 * and [appendingSink] for streaming reads and writes.
 *
 * File handles must be closed when they are no longer needed. It is an error to read, write, or
 * create streams after a file handle is closed. The operating system resources held by a file
 * handle will be released once the file handle **and** all of its streams are closed.
 *
 * Although this class offers both reading and writing APIs, file handle instances may be
 * read-only or write-only. For example, a handle to a file on a read-only file system will throw an
 * exception if a write is attempted.
 *
 * File handles may be used by multiple threads concurrently. But the individual sources and sinks
 * produced by a file handle are not safe for concurrent use.
 */
__attribute__((swift_name("OkioFileHandle")))
@interface Zkbrain_parserOkioFileHandle : Zkbrain_parserBase <Zkbrain_parserOkioCloseable>
@property (readonly) Zkbrain_parserOkioLock *lock __attribute__((swift_name("lock")));
@property (readonly) BOOL readWrite __attribute__((swift_name("readWrite")));
- (instancetype)initWithReadWrite:(BOOL)readWrite __attribute__((swift_name("init(readWrite:)"))) __attribute__((objc_designated_initializer));

/**
 * Returns a sink that writes to this starting at the end. The returned sink must be closed when
 * it is no longer needed.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (id<Zkbrain_parserOkioSink> _Nullable)appendingSinkAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("appendingSink()")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)closeAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("close()")));

/** Pushes all buffered bytes to their final destination.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)flushAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("flush()")));

/**
 * Returns the position of [sink] in the file. The argument [sink] must be either a sink produced
 * by this file handle, or a [BufferedSink] that directly wraps such a sink. If the parameter is a
 * [BufferedSink], it adjusts for buffered bytes.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (int64_t)positionSink:(id<Zkbrain_parserOkioSink>)sink error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("position(sink:)"))) __attribute__((swift_error(nonnull_error)));

/**
 * Returns the position of [source] in the file. The argument [source] must be either a source
 * produced by this file handle, or a [BufferedSource] that directly wraps such a source. If the
 * parameter is a [BufferedSource], it adjusts for buffered bytes.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (int64_t)positionSource:(id<Zkbrain_parserOkioSource>)source error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("position(source:)"))) __attribute__((swift_error(nonnull_error)));

/**
 * Subclasses should implement this to release resources held by this file handle. It is invoked
 * once both the file handle is closed, and also all sources and sinks produced by it are also
 * closed.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
 * @note This method has protected visibility in Kotlin source and is intended only for use by subclasses.
*/
- (BOOL)protectedCloseAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("protectedClose()")));

/** Like [flush] but not performing any close check.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
 * @note This method has protected visibility in Kotlin source and is intended only for use by subclasses.
*/
- (BOOL)protectedFlushAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("protectedFlush()")));

/** Like [read] but not performing any close check.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
 * @note This method has protected visibility in Kotlin source and is intended only for use by subclasses.
*/
- (int32_t)protectedReadFileOffset:(int64_t)fileOffset array:(Zkbrain_parserKotlinByteArray *)array arrayOffset:(int32_t)arrayOffset byteCount:(int32_t)byteCount error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("protectedRead(fileOffset:array:arrayOffset:byteCount:)"))) __attribute__((swift_error(nonnull_error)));

/** Like [resize] but not performing any close check.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
 * @note This method has protected visibility in Kotlin source and is intended only for use by subclasses.
*/
- (BOOL)protectedResizeSize:(int64_t)size error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("protectedResize(size:)")));

/** Like [size] but not performing any close check.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
 * @note This method has protected visibility in Kotlin source and is intended only for use by subclasses.
*/
- (int64_t)protectedSizeAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("protectedSize()"))) __attribute__((swift_error(nonnull_error)));

/** Like [write] but not performing any close check.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
 * @note This method has protected visibility in Kotlin source and is intended only for use by subclasses.
*/
- (BOOL)protectedWriteFileOffset:(int64_t)fileOffset array:(Zkbrain_parserKotlinByteArray *)array arrayOffset:(int32_t)arrayOffset byteCount:(int32_t)byteCount error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("protectedWrite(fileOffset:array:arrayOffset:byteCount:)")));

/**
 * Reads at least 1, and up to [byteCount] bytes from this starting at [fileOffset] and appends
 * them to [sink]. Returns the number of bytes read, or -1 if [fileOffset] equals [size].
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (int64_t)readFileOffset:(int64_t)fileOffset sink:(Zkbrain_parserOkioBuffer *)sink byteCount:(int64_t)byteCount error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("read(fileOffset:sink:byteCount:)"))) __attribute__((swift_error(nonnull_error)));

/**
 * Reads at least 1, and up to [byteCount] bytes from this starting at [fileOffset] and copies
 * them to [array] at [arrayOffset]. Returns the number of bytes read, or -1 if [fileOffset]
 * equals [size].
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (int32_t)readFileOffset:(int64_t)fileOffset array:(Zkbrain_parserKotlinByteArray *)array arrayOffset:(int32_t)arrayOffset byteCount:(int32_t)byteCount error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("read(fileOffset:array:arrayOffset:byteCount:)"))) __attribute__((swift_error(nonnull_error)));

/**
 * Change the position of [sink] in the file to [position]. The argument [sink] must be either a
 * sink produced by this file handle, or a [BufferedSink] that directly wraps such a sink. If the
 * parameter is a [BufferedSink], it emits for buffered bytes.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)repositionSink:(id<Zkbrain_parserOkioSink>)sink position:(int64_t)position error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("reposition(sink:position:)")));

/**
 * Change the position of [source] in the file to [position]. The argument [source] must be either
 * a source produced by this file handle, or a [BufferedSource] that directly wraps such a source.
 * If the parameter is a [BufferedSource], it will skip or clear buffered bytes.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)repositionSource:(id<Zkbrain_parserOkioSource>)source position:(int64_t)position error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("reposition(source:position:)")));

/**
 * Changes the number of bytes in this file to [size]. This will remove bytes from the end if the
 * new size is smaller. It will add `0` bytes to the end if it is larger.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)resizeSize:(int64_t)size error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("resize(size:)")));

/**
 * Returns a sink that writes to this starting at [fileOffset]. The returned sink must be closed
 * when it is no longer needed.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (id<Zkbrain_parserOkioSink> _Nullable)sinkFileOffset:(int64_t)fileOffset error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("sink(fileOffset:)")));

/**
 * Returns the total number of bytes in the file. This will change if the file size changes.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (int64_t)sizeAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("size()"))) __attribute__((swift_error(nonnull_error)));

/**
 * Returns a source that reads from this starting at [fileOffset]. The returned source must be
 * closed when it is no longer needed.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (id<Zkbrain_parserOkioSource> _Nullable)sourceFileOffset:(int64_t)fileOffset error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("source(fileOffset:)")));

/** Removes [byteCount] bytes from [source] and writes them to this at [fileOffset].
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)writeFileOffset:(int64_t)fileOffset source:(Zkbrain_parserOkioBuffer *)source byteCount:(int64_t)byteCount error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("write(fileOffset:source:byteCount:)")));

/** Reads [byteCount] bytes from [array] and writes them to this at [fileOffset]. */
- (void)writeFileOffset:(int64_t)fileOffset array:(Zkbrain_parserKotlinByteArray *)array arrayOffset:(int32_t)arrayOffset byteCount:(int32_t)byteCount __attribute__((swift_name("write(fileOffset:array:arrayOffset:byteCount:)")));

/**
 * True if this handle supports both reading and writing. If this is false all write operations
 * including [write], [sink], [resize], and [flush] will all throw [IllegalStateException] if
 * called.
 */
@end


/**
 * Supplies a stream of bytes. Use this interface to read data from wherever it's located: from the
 * network, storage, or a buffer in memory. Sources may be layered to transform supplied data, such
 * as to decompress, decrypt, or remove protocol framing.
 *
 * Most applications shouldn't operate on a source directly, but rather on a [BufferedSource] which
 * is both more efficient and more convenient. Use [buffer] to wrap any source with a buffer.
 *
 * Sources are easy to test: just use a [Buffer] in your tests, and fill it with the data your
 * application is to read.
 *
 * ### Comparison with InputStream
 * This interface is functionally equivalent to [java.io.InputStream].
 *
 * `InputStream` requires multiple layers when consumed data is heterogeneous: a `DataInputStream`
 * for primitive values, a `BufferedInputStream` for buffering, and `InputStreamReader` for strings.
 * This library uses `BufferedSource` for all of the above.
 *
 * Source avoids the impossible-to-implement [available()][java.io.InputStream.available] method.
 * Instead callers specify how many bytes they [require][BufferedSource.require].
 *
 * Source omits the unsafe-to-compose [mark and reset][java.io.InputStream.mark] state that's
 * tracked by `InputStream`; instead, callers just buffer what they need.
 *
 * When implementing a source, you don't need to worry about the [read()][java.io.InputStream.read]
 * method that is awkward to implement efficiently and returns one of 257 possible values.
 *
 * And source has a stronger `skip` method: [BufferedSource.skip] won't return prematurely.
 *
 * ### Interop with InputStream
 *
 * Use [source] to adapt an `InputStream` to a source. Use [BufferedSource.inputStream] to adapt a
 * source to an `InputStream`.
 */
__attribute__((swift_name("OkioSource")))
@protocol Zkbrain_parserOkioSource <Zkbrain_parserOkioCloseable>
@required

/**
 * Removes at least 1, and up to `byteCount` bytes from this and appends them to `sink`. Returns
 * the number of bytes read, or -1 if this source is exhausted.
 *
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (int64_t)readSink:(Zkbrain_parserOkioBuffer *)sink byteCount:(int64_t)byteCount error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("read(sink:byteCount:)"))) __attribute__((swift_error(nonnull_error)));

/** Returns the timeout for this source.  */
- (Zkbrain_parserOkioTimeout *)timeout __attribute__((swift_name("timeout()")));
@end

__attribute__((swift_name("OkioBufferedSource")))
@protocol Zkbrain_parserOkioBufferedSource <Zkbrain_parserOkioSource>
@required
- (BOOL)exhausted __attribute__((swift_name("exhausted()")));
- (int64_t)indexOfB:(int8_t)b __attribute__((swift_name("indexOf(b:)")));
- (int64_t)indexOfBytes:(Zkbrain_parserOkioByteString *)bytes __attribute__((swift_name("indexOf(bytes:)")));
- (int64_t)indexOfB:(int8_t)b fromIndex:(int64_t)fromIndex __attribute__((swift_name("indexOf(b:fromIndex:)")));
- (int64_t)indexOfBytes:(Zkbrain_parserOkioByteString *)bytes fromIndex:(int64_t)fromIndex __attribute__((swift_name("indexOf(bytes:fromIndex:)")));
- (int64_t)indexOfB:(int8_t)b fromIndex:(int64_t)fromIndex toIndex:(int64_t)toIndex __attribute__((swift_name("indexOf(b:fromIndex:toIndex:)")));
- (int64_t)indexOfBytes:(Zkbrain_parserOkioByteString *)bytes fromIndex:(int64_t)fromIndex toIndex:(int64_t)toIndex __attribute__((swift_name("indexOf(bytes:fromIndex:toIndex:)")));
- (int64_t)indexOfElementTargetBytes:(Zkbrain_parserOkioByteString *)targetBytes __attribute__((swift_name("indexOfElement(targetBytes:)")));
- (int64_t)indexOfElementTargetBytes:(Zkbrain_parserOkioByteString *)targetBytes fromIndex:(int64_t)fromIndex __attribute__((swift_name("indexOfElement(targetBytes:fromIndex:)")));
- (id<Zkbrain_parserOkioBufferedSource>)peek __attribute__((swift_name("peek()")));
- (BOOL)rangeEqualsOffset:(int64_t)offset bytes:(Zkbrain_parserOkioByteString *)bytes __attribute__((swift_name("rangeEquals(offset:bytes:)")));
- (BOOL)rangeEqualsOffset:(int64_t)offset bytes:(Zkbrain_parserOkioByteString *)bytes bytesOffset:(int32_t)bytesOffset byteCount:(int32_t)byteCount __attribute__((swift_name("rangeEquals(offset:bytes:bytesOffset:byteCount:)")));
- (int32_t)readSink:(Zkbrain_parserKotlinByteArray *)sink __attribute__((swift_name("read(sink:)")));
- (int32_t)readSink:(Zkbrain_parserKotlinByteArray *)sink offset:(int32_t)offset byteCount:(int32_t)byteCount __attribute__((swift_name("read(sink:offset:byteCount:)")));
- (int64_t)readAllSink:(id<Zkbrain_parserOkioSink>)sink __attribute__((swift_name("readAll(sink:)")));
- (int8_t)readByte __attribute__((swift_name("readByte()")));
- (Zkbrain_parserKotlinByteArray *)readByteArray __attribute__((swift_name("readByteArray()")));
- (Zkbrain_parserKotlinByteArray *)readByteArrayByteCount:(int64_t)byteCount __attribute__((swift_name("readByteArray(byteCount:)")));
- (Zkbrain_parserOkioByteString *)readByteString __attribute__((swift_name("readByteString()")));
- (Zkbrain_parserOkioByteString *)readByteStringByteCount:(int64_t)byteCount __attribute__((swift_name("readByteString(byteCount:)")));
- (int64_t)readDecimalLong __attribute__((swift_name("readDecimalLong()")));
- (void)readFullySink:(Zkbrain_parserKotlinByteArray *)sink __attribute__((swift_name("readFully(sink:)")));
- (void)readFullySink:(Zkbrain_parserOkioBuffer *)sink byteCount:(int64_t)byteCount __attribute__((swift_name("readFully(sink:byteCount:)")));
- (int64_t)readHexadecimalUnsignedLong __attribute__((swift_name("readHexadecimalUnsignedLong()")));
- (int32_t)readInt __attribute__((swift_name("readInt()")));
- (int32_t)readIntLe __attribute__((swift_name("readIntLe()")));
- (int64_t)readLong __attribute__((swift_name("readLong()")));
- (int64_t)readLongLe __attribute__((swift_name("readLongLe()")));
- (int16_t)readShort __attribute__((swift_name("readShort()")));
- (int16_t)readShortLe __attribute__((swift_name("readShortLe()")));
- (NSString *)readUtf8 __attribute__((swift_name("readUtf8()")));
- (NSString *)readUtf8ByteCount:(int64_t)byteCount __attribute__((swift_name("readUtf8(byteCount:)")));
- (int32_t)readUtf8CodePoint __attribute__((swift_name("readUtf8CodePoint()")));
- (NSString * _Nullable)readUtf8Line __attribute__((swift_name("readUtf8Line()")));
- (NSString *)readUtf8LineStrict __attribute__((swift_name("readUtf8LineStrict()")));
- (NSString *)readUtf8LineStrictLimit:(int64_t)limit __attribute__((swift_name("readUtf8LineStrict(limit:)")));
- (BOOL)requestByteCount:(int64_t)byteCount __attribute__((swift_name("request(byteCount:)")));
- (void)requireByteCount:(int64_t)byteCount __attribute__((swift_name("require(byteCount:)")));
- (int32_t)selectOptions:(NSArray<Zkbrain_parserOkioByteString *> *)options __attribute__((swift_name("select(options:)")));
- (id _Nullable)selectOptions_:(NSArray<id> *)options __attribute__((swift_name("select(options_:)")));
- (void)skipByteCount:(int64_t)byteCount __attribute__((swift_name("skip(byteCount:)")));
@property (readonly) Zkbrain_parserOkioBuffer *buffer __attribute__((swift_name("buffer")));
@end

__attribute__((swift_name("OkioBufferedSink")))
@protocol Zkbrain_parserOkioBufferedSink <Zkbrain_parserOkioSink>
@required
- (id<Zkbrain_parserOkioBufferedSink>)emit __attribute__((swift_name("emit()")));
- (id<Zkbrain_parserOkioBufferedSink>)emitCompleteSegments __attribute__((swift_name("emitCompleteSegments()")));
- (id<Zkbrain_parserOkioBufferedSink>)writeSource:(Zkbrain_parserKotlinByteArray *)source __attribute__((swift_name("write(source:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeByteString:(Zkbrain_parserOkioByteString *)byteString __attribute__((swift_name("write(byteString:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeSource:(id<Zkbrain_parserOkioSource>)source byteCount:(int64_t)byteCount __attribute__((swift_name("write(source:byteCount_:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeSource:(Zkbrain_parserKotlinByteArray *)source offset:(int32_t)offset byteCount:(int32_t)byteCount __attribute__((swift_name("write(source:offset:byteCount:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeByteString:(Zkbrain_parserOkioByteString *)byteString offset:(int32_t)offset byteCount:(int32_t)byteCount __attribute__((swift_name("write(byteString:offset:byteCount:)")));
- (int64_t)writeAllSource:(id<Zkbrain_parserOkioSource>)source __attribute__((swift_name("writeAll(source:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeByteB:(int32_t)b __attribute__((swift_name("writeByte(b:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeDecimalLongV:(int64_t)v __attribute__((swift_name("writeDecimalLong(v:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeHexadecimalUnsignedLongV:(int64_t)v __attribute__((swift_name("writeHexadecimalUnsignedLong(v:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeIntI:(int32_t)i __attribute__((swift_name("writeInt(i:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeIntLeI:(int32_t)i __attribute__((swift_name("writeIntLe(i:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeLongV:(int64_t)v __attribute__((swift_name("writeLong(v:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeLongLeV:(int64_t)v __attribute__((swift_name("writeLongLe(v:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeShortS:(int32_t)s __attribute__((swift_name("writeShort(s:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeShortLeS:(int32_t)s __attribute__((swift_name("writeShortLe(s:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeUtf8String:(NSString *)string __attribute__((swift_name("writeUtf8(string:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeUtf8String:(NSString *)string beginIndex:(int32_t)beginIndex endIndex:(int32_t)endIndex __attribute__((swift_name("writeUtf8(string:beginIndex:endIndex:)")));
- (id<Zkbrain_parserOkioBufferedSink>)writeUtf8CodePointCodePoint:(int32_t)codePoint __attribute__((swift_name("writeUtf8CodePoint(codePoint:)")));
@property (readonly) Zkbrain_parserOkioBuffer *buffer __attribute__((swift_name("buffer")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Korlibs_io_vfsVfsFile.ProcessResult")))
@interface Zkbrain_parserKorlibs_io_vfsVfsFileProcessResult : Zkbrain_parserBase
@property (readonly) int32_t exitCode __attribute__((swift_name("exitCode")));
@property (readonly) NSString *stderr __attribute__((swift_name("stderr")));
@property (readonly) NSString *stdout __attribute__((swift_name("stdout")));
- (instancetype)initWithExitCode:(int32_t)exitCode stdout:(NSString *)stdout stderr:(NSString *)stderr __attribute__((swift_name("init(exitCode:stdout:stderr:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserKorlibs_io_vfsVfsFileProcessResult *)doCopyExitCode:(int32_t)exitCode stdout:(NSString *)stdout stderr:(NSString *)stderr __attribute__((swift_name("doCopy(exitCode:stdout:stderr:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Korlibs_io_vfsVfsStat")))
@interface Zkbrain_parserKorlibs_io_vfsVfsStat : Zkbrain_parserBase <Zkbrain_parserKorlibs_io_vfsPath>
@property (readonly) double createTime __attribute__((swift_name("createTime")));
@property (readonly) int64_t device __attribute__((swift_name("device")));
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfsFile *enrichedFile __attribute__((swift_name("enrichedFile")));
@property (readonly) Zkbrain_parserKotlinThrowable * _Nullable exception __attribute__((swift_name("exception")));
@property (readonly) BOOL exists __attribute__((swift_name("exists")));
@property (readonly) id _Nullable extraInfo __attribute__((swift_name("extraInfo")));
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfsFile *file __attribute__((swift_name("file")));
@property (readonly) NSString *group __attribute__((swift_name("group")));
@property (readonly) NSString * _Nullable id __attribute__((swift_name("id")));
@property (readonly) int64_t inode __attribute__((swift_name("inode")));
@property (readonly) BOOL isDirectory __attribute__((swift_name("isDirectory")));
@property (readonly) BOOL isFile __attribute__((swift_name("isFile")));
@property (readonly) id<Zkbrain_parserKorlibs_io_vfsVfsFileKind> _Nullable kind __attribute__((swift_name("kind")));
@property (readonly) double lastAccessTime __attribute__((swift_name("lastAccessTime")));
@property (readonly) int32_t mode __attribute__((swift_name("mode")));
@property (readonly) double modifiedTime __attribute__((swift_name("modifiedTime")));
@property (readonly) NSString *owner __attribute__((swift_name("owner")));
@property (readonly) id pathInfo __attribute__((swift_name("pathInfo")));
@property (readonly) int32_t permissions __attribute__((swift_name("permissions")));
@property (readonly) int64_t size __attribute__((swift_name("size")));
- (instancetype)initWithFile:(Zkbrain_parserKorlibs_io_vfsVfsFile *)file exists:(BOOL)exists isDirectory:(BOOL)isDirectory size:(int64_t)size device:(int64_t)device inode:(int64_t)inode mode:(int32_t)mode owner:(NSString *)owner group:(NSString *)group createTime:(double)createTime modifiedTime:(double)modifiedTime lastAccessTime:(double)lastAccessTime extraInfo:(id _Nullable)extraInfo kind:(id<Zkbrain_parserKorlibs_io_vfsVfsFileKind> _Nullable)kind id:(NSString * _Nullable)id exception:(Zkbrain_parserKotlinThrowable * _Nullable)exception __attribute__((swift_name("init(file:exists:isDirectory:size:device:inode:mode:owner:group:createTime:modifiedTime:lastAccessTime:extraInfo:kind:id:exception:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserKorlibs_io_vfsVfsStat *)doCopyFile:(Zkbrain_parserKorlibs_io_vfsVfsFile *)file exists:(BOOL)exists isDirectory:(BOOL)isDirectory size:(int64_t)size device:(int64_t)device inode:(int64_t)inode mode:(int32_t)mode owner:(NSString *)owner group:(NSString *)group createTime:(double)createTime modifiedTime:(double)modifiedTime lastAccessTime:(double)lastAccessTime extraInfo:(id _Nullable)extraInfo kind:(id<Zkbrain_parserKorlibs_io_vfsVfsFileKind> _Nullable)kind id:(NSString * _Nullable)id exception:(Zkbrain_parserKotlinThrowable * _Nullable)exception __attribute__((swift_name("doCopy(file:exists:isDirectory:size:device:inode:mode:owner:group:createTime:modifiedTime:lastAccessTime:extraInfo:kind:id:exception:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
- (NSString *)toStringShowFile:(BOOL)showFile __attribute__((swift_name("toString(showFile:)")));

/**
 * Gets the unix-like permissions inverse of [VfsFile.chmod]
 */
@end


/**
 * @note annotations
 *   kotlin.SinceKotlin(version="2.0")
*/
__attribute__((swift_name("KotlinAutoCloseable")))
@protocol Zkbrain_parserKotlinAutoCloseable
@required
- (void)close __attribute__((swift_name("close_()")));
@end


/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.3")
*/
__attribute__((swift_name("KotlinCoroutineContext")))
@protocol Zkbrain_parserKotlinCoroutineContext
@required
- (id _Nullable)foldInitial:(id _Nullable)initial operation:(id _Nullable (^)(id _Nullable, id<Zkbrain_parserKotlinCoroutineContextElement>))operation __attribute__((swift_name("fold(initial:operation:)")));
- (id<Zkbrain_parserKotlinCoroutineContextElement> _Nullable)getKey:(id<Zkbrain_parserKotlinCoroutineContextKey>)key __attribute__((swift_name("get(key:)")));
- (id<Zkbrain_parserKotlinCoroutineContext>)minusKeyKey:(id<Zkbrain_parserKotlinCoroutineContextKey>)key __attribute__((swift_name("minusKey(key:)")));
- (id<Zkbrain_parserKotlinCoroutineContext>)plusContext:(id<Zkbrain_parserKotlinCoroutineContext>)context __attribute__((swift_name("plus(context:)")));
@end


/**
 * [SerializersModule] is a collection of serializers used by [ContextualSerializer] and [PolymorphicSerializer]
 * to override or provide serializers at the runtime, whereas at the compile-time they provided by the serialization plugin.
 * It can be considered as a map where serializers can be found using their statically known KClasses.
 *
 * To enable runtime serializers resolution, one of the special annotations must be used on target types
 * ([Polymorphic] or [Contextual]), and a serial module with serializers should be used during construction of [SerialFormat].
 *
 * Serializers module can be built with `SerializersModule {}` builder function.
 * Empty module can be obtained with `EmptySerializersModule()` factory function.
 *
 * @see Contextual
 * @see Polymorphic
 */
__attribute__((swift_name("Kotlinx_serialization_coreSerializersModule")))
@interface Zkbrain_parserKotlinx_serialization_coreSerializersModule : Zkbrain_parserBase

/**
 * Copies contents of this module to the given [collector].
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (void)dumpToCollector:(id<Zkbrain_parserKotlinx_serialization_coreSerializersModuleCollector>)collector __attribute__((swift_name("dumpTo(collector:)")));

/**
 * Returns a contextual serializer associated with a given [kClass].
 * If given class has generic parameters and module has provider for [kClass],
 * [typeArgumentsSerializers] are used to create serializer.
 * This method is used in context-sensitive operations on a property marked with [Contextual] by a [ContextualSerializer].
 *
 * @see SerializersModuleBuilder.contextual
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer> _Nullable)getContextualKClass:(id<Zkbrain_parserKotlinKClass>)kClass typeArgumentsSerializers:(NSArray<id<Zkbrain_parserKotlinx_serialization_coreKSerializer>> *)typeArgumentsSerializers __attribute__((swift_name("getContextual(kClass:typeArgumentsSerializers:)")));

/**
 * Returns a polymorphic serializer registered for a class of the given [value] in the scope of [baseClass].
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (id<Zkbrain_parserKotlinx_serialization_coreSerializationStrategy> _Nullable)getPolymorphicBaseClass:(id<Zkbrain_parserKotlinKClass>)baseClass value:(id)value __attribute__((swift_name("getPolymorphic(baseClass:value:)")));

/**
 * Returns a polymorphic deserializer registered for a [serializedClassName] in the scope of [baseClass]
 * or default value constructed from [serializedClassName] if a default serializer provider was registered.
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (id<Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy> _Nullable)getPolymorphicBaseClass:(id<Zkbrain_parserKotlinKClass>)baseClass serializedClassName:(NSString * _Nullable)serializedClassName __attribute__((swift_name("getPolymorphic(baseClass:serializedClassName:)")));
@end


/**
 * The default instance of [Json] with default configuration.
 *
 * Example of usage:
 * ```
 * @Serializable
 * class Project(val name: String, val language: String)
 *
 * val data = Project("kotlinx.serialization", "Kotlin")
 * // Prints {"name":"kotlinx.serialization","language":"Kotlin"}
 * println(Json.encodeToString(data))
 * ```
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_jsonJson.Default")))
@interface Zkbrain_parserKotlinx_serialization_jsonJsonDefault : Zkbrain_parserKotlinx_serialization_jsonJson
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_jsonJsonDefault *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * The default instance of [Json] with default configuration.
 *
 * Example of usage:
 * ```
 * @Serializable
 * class Project(val name: String, val language: String)
 *
 * val data = Project("kotlinx.serialization", "Kotlin")
 * // Prints {"name":"kotlinx.serialization","language":"Kotlin"}
 * println(Json.encodeToString(data))
 * ```
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)default_ __attribute__((swift_name("init()")));
@end


/**
 * Configuration of the current [Json] instance available through [Json.configuration]
 * and configured with [JsonBuilder] constructor.
 *
 * Can be used for debug purposes and for custom Json-specific serializers
 * via [JsonEncoder] and [JsonDecoder].
 *
 * Standalone configuration object is meaningless and can nor be used outside the
 * [Json], neither new [Json] instance can be created from it.
 *
 * Detailed description of each property is available in [JsonBuilder] class.
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_jsonJsonConfiguration")))
@interface Zkbrain_parserKotlinx_serialization_jsonJsonConfiguration : Zkbrain_parserBase
@property (readonly) BOOL allowComments __attribute__((swift_name("allowComments")));
@property (readonly) BOOL allowSpecialFloatingPointValues __attribute__((swift_name("allowSpecialFloatingPointValues")));
@property (readonly) BOOL allowStructuredMapKeys __attribute__((swift_name("allowStructuredMapKeys")));
@property (readonly) BOOL allowTrailingComma __attribute__((swift_name("allowTrailingComma")));
@property (readonly) NSString *classDiscriminator __attribute__((swift_name("classDiscriminator")));
@property Zkbrain_parserKotlinx_serialization_jsonClassDiscriminatorMode *classDiscriminatorMode __attribute__((swift_name("classDiscriminatorMode")));
@property (readonly) BOOL coerceInputValues __attribute__((swift_name("coerceInputValues")));
@property (readonly) BOOL decodeEnumsCaseInsensitive __attribute__((swift_name("decodeEnumsCaseInsensitive")));
@property (readonly) BOOL encodeDefaults __attribute__((swift_name("encodeDefaults")));
@property BOOL exceptionsWithDebugInfo __attribute__((swift_name("exceptionsWithDebugInfo")));
@property (readonly) BOOL explicitNulls __attribute__((swift_name("explicitNulls")));
@property (readonly) BOOL ignoreUnknownKeys __attribute__((swift_name("ignoreUnknownKeys")));
@property (readonly) BOOL isLenient __attribute__((swift_name("isLenient")));
@property (readonly) id<Zkbrain_parserKotlinx_serialization_jsonJsonNamingStrategy> _Nullable namingStrategy __attribute__((swift_name("namingStrategy")));
@property (readonly) BOOL prettyPrint __attribute__((swift_name("prettyPrint")));
@property (readonly) NSString *prettyPrintIndent __attribute__((swift_name("prettyPrintIndent")));
@property (readonly) BOOL useAlternativeNames __attribute__((swift_name("useAlternativeNames")));
@property (readonly) BOOL useArrayPolymorphism __attribute__((swift_name("useArrayPolymorphism")));

/** @suppress Dokka **/
- (NSString *)description __attribute__((swift_name("description()")));

/**
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/

/**
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/

/**
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
@end

__attribute__((swift_name("KotlinShortIterator")))
@interface Zkbrain_parserKotlinShortIterator : Zkbrain_parserBase <Zkbrain_parserKotlinIterator>
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (Zkbrain_parserShort *)next __attribute__((swift_name("next()")));
- (int16_t)nextShort __attribute__((swift_name("nextShort()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Korlibs_stringCharset.Companion")))
@interface Zkbrain_parserKorlibs_stringCharsetCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserKorlibs_stringCharsetCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (void)appendCodePointV:(Zkbrain_parserKotlinStringBuilder *)receiver codePoint:(int32_t)codePoint __attribute__((swift_name("appendCodePointV(_:codePoint:)")));
- (void)decodeCodePointsSrc:(id)src start:(int32_t)start end:(int32_t)end block:(void (^)(Zkbrain_parserInt *))block __attribute__((swift_name("decodeCodePoints(src:start:end:block:)")));
- (Zkbrain_parserKorlibs_stringCharset *)forNameName:(NSString *)name __attribute__((swift_name("forName(name:)")));
- (void)registerProviderProvider:(id<Zkbrain_parserKorlibs_stringCharsetProvider>)provider __attribute__((swift_name("registerProvider(provider:)")));
- (id _Nullable)registerProviderProvider:(id<Zkbrain_parserKorlibs_stringCharsetProvider>)provider block:(id _Nullable (^)(void))block __attribute__((swift_name("registerProvider(provider:block:)")));
- (void)unregisterProviderProvider:(id<Zkbrain_parserKorlibs_stringCharsetProvider>)provider __attribute__((swift_name("unregisterProvider(provider:)")));
@end

__attribute__((swift_name("KotlinCharSequence")))
@protocol Zkbrain_parserKotlinCharSequence
@required
- (unichar)getIndex:(int32_t)index __attribute__((swift_name("get(index:)")));
- (id)subSequenceStartIndex:(int32_t)startIndex endIndex:(int32_t)endIndex __attribute__((swift_name("subSequence(startIndex:endIndex:)")));
@property (readonly) int32_t length __attribute__((swift_name("length")));
@end

__attribute__((swift_name("KotlinAppendable")))
@protocol Zkbrain_parserKotlinAppendable
@required

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (id<Zkbrain_parserKotlinAppendable>)appendValue:(unichar)value __attribute__((swift_name("append(value:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (id<Zkbrain_parserKotlinAppendable>)appendValue_:(id _Nullable)value __attribute__((swift_name("append(value_:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (id<Zkbrain_parserKotlinAppendable>)appendValue:(id _Nullable)value startIndex:(int32_t)startIndex endIndex:(int32_t)endIndex __attribute__((swift_name("append(value:startIndex:endIndex:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinStringBuilder")))
@interface Zkbrain_parserKotlinStringBuilder : Zkbrain_parserBase <Zkbrain_parserKotlinCharSequence, Zkbrain_parserKotlinAppendable>
@property (readonly) int32_t length __attribute__((swift_name("length")));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (instancetype)initWithContent:(id)content __attribute__((swift_name("init(content:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithCapacity:(int32_t)capacity __attribute__((swift_name("init(capacity:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithContent_:(NSString *)content __attribute__((swift_name("init(content_:)"))) __attribute__((objc_designated_initializer));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue__:(id _Nullable)value __attribute__((swift_name("append(value__:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue___:(BOOL)value __attribute__((swift_name("append(value___:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue____:(int8_t)value __attribute__((swift_name("append(value____:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue:(unichar)value __attribute__((swift_name("append(value:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue_____:(Zkbrain_parserKotlinCharArray *)value __attribute__((swift_name("append(value_____:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue_:(id _Nullable)value __attribute__((swift_name("append(value_:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue______:(double)value __attribute__((swift_name("append(value______:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue_______:(float)value __attribute__((swift_name("append(value_______:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue________:(int32_t)value __attribute__((swift_name("append(value________:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue_________:(int64_t)value __attribute__((swift_name("append(value_________:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue__________:(int16_t)value __attribute__((swift_name("append(value__________:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue___________:(NSString * _Nullable)value __attribute__((swift_name("append(value___________:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendValue:(id _Nullable)value startIndex:(int32_t)startIndex endIndex:(int32_t)endIndex __attribute__((swift_name("append(value:startIndex:endIndex:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendRangeValue:(Zkbrain_parserKotlinCharArray *)value startIndex:(int32_t)startIndex endIndex:(int32_t)endIndex __attribute__((swift_name("appendRange(value:startIndex:endIndex:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)appendRangeValue:(id)value startIndex:(int32_t)startIndex endIndex_:(int32_t)endIndex __attribute__((swift_name("appendRange(value:startIndex:endIndex_:)")));
- (int32_t)capacity __attribute__((swift_name("capacity()")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)deleteAtIndex:(int32_t)index __attribute__((swift_name("deleteAt(index:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)deleteRangeStartIndex:(int32_t)startIndex endIndex:(int32_t)endIndex __attribute__((swift_name("deleteRange(startIndex:endIndex:)")));
- (void)ensureCapacityMinimumCapacity:(int32_t)minimumCapacity __attribute__((swift_name("ensureCapacity(minimumCapacity:)")));
- (unichar)getIndex:(int32_t)index __attribute__((swift_name("get(index:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
*/
- (int32_t)indexOfString:(NSString *)string __attribute__((swift_name("indexOf(string:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
*/
- (int32_t)indexOfString:(NSString *)string startIndex:(int32_t)startIndex __attribute__((swift_name("indexOf(string:startIndex:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value:(id _Nullable)value __attribute__((swift_name("insert(index:value:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value_:(BOOL)value __attribute__((swift_name("insert(index:value_:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value__:(int8_t)value __attribute__((swift_name("insert(index:value__:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value___:(unichar)value __attribute__((swift_name("insert(index:value___:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value____:(Zkbrain_parserKotlinCharArray *)value __attribute__((swift_name("insert(index:value____:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value_____:(id _Nullable)value __attribute__((swift_name("insert(index:value_____:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value______:(double)value __attribute__((swift_name("insert(index:value______:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value_______:(float)value __attribute__((swift_name("insert(index:value_______:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value________:(int32_t)value __attribute__((swift_name("insert(index:value________:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value_________:(int64_t)value __attribute__((swift_name("insert(index:value_________:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value__________:(int16_t)value __attribute__((swift_name("insert(index:value__________:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertIndex:(int32_t)index value___________:(NSString * _Nullable)value __attribute__((swift_name("insert(index:value___________:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertRangeIndex:(int32_t)index value:(Zkbrain_parserKotlinCharArray *)value startIndex:(int32_t)startIndex endIndex:(int32_t)endIndex __attribute__((swift_name("insertRange(index:value:startIndex:endIndex:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)insertRangeIndex:(int32_t)index value:(id)value startIndex:(int32_t)startIndex endIndex_:(int32_t)endIndex __attribute__((swift_name("insertRange(index:value:startIndex:endIndex_:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
*/
- (int32_t)lastIndexOfString:(NSString *)string __attribute__((swift_name("lastIndexOf(string:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
*/
- (int32_t)lastIndexOfString:(NSString *)string startIndex:(int32_t)startIndex __attribute__((swift_name("lastIndexOf(string:startIndex:)")));

/**
 * @note annotations
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)reverse __attribute__((swift_name("reverse()")));
- (void)setIndex:(int32_t)index value:(unichar)value __attribute__((swift_name("set(index:value:)")));
- (void)setLengthNewLength:(int32_t)newLength __attribute__((swift_name("setLength(newLength:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
 *   kotlin.IgnorableReturnValue
*/
- (Zkbrain_parserKotlinStringBuilder *)setRangeStartIndex:(int32_t)startIndex endIndex:(int32_t)endIndex value:(NSString *)value __attribute__((swift_name("setRange(startIndex:endIndex:value:)")));
- (id)subSequenceStartIndex:(int32_t)startIndex endIndex:(int32_t)endIndex __attribute__((swift_name("subSequence(startIndex:endIndex:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
*/
- (NSString *)substringStartIndex:(int32_t)startIndex __attribute__((swift_name("substring(startIndex:)")));
- (NSString *)substringStartIndex:(int32_t)startIndex endIndex:(int32_t)endIndex __attribute__((swift_name("substring(startIndex:endIndex:)")));

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.4")
*/
- (void)toCharArrayDestination:(Zkbrain_parserKotlinCharArray *)destination destinationOffset:(int32_t)destinationOffset startIndex:(int32_t)startIndex endIndex:(int32_t)endIndex __attribute__((swift_name("toCharArray(destination:destinationOffset:startIndex:endIndex:)")));
- (NSString *)description __attribute__((swift_name("description()")));
- (void)trimToSize __attribute__((swift_name("trimToSize()")));
@end


/**
 * Analogous to [StringBuilder] but for [ByteArray]. Allows to [append] values to end calling [toByteArray].
 * Provides some methods like [s16LE] or [f32BE] to append specific bit representations easily.
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Korlibs_platformByteArrayBuilder")))
@interface Zkbrain_parserKorlibs_platformByteArrayBuilder : Zkbrain_parserBase
@property (readonly) BOOL allowGrow __attribute__((swift_name("allowGrow")));
@property Zkbrain_parserKotlinByteArray *data __attribute__((swift_name("data")));
@property int32_t size __attribute__((swift_name("size")));
- (instancetype)initWithInitialCapacity:(int32_t)initialCapacity __attribute__((swift_name("init(initialCapacity:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithData:(Zkbrain_parserKotlinByteArray *)data size:(int32_t)size allowGrow:(BOOL)allowGrow __attribute__((swift_name("init(data:size:allowGrow:)"))) __attribute__((objc_designated_initializer));

/** Appends a byte [v] to the buffer */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)appendV:(int8_t)v __attribute__((swift_name("append(v:)")));

/** Appends a sequence vararg of bytes [v] to the buffer */
- (void)appendV_:(Zkbrain_parserKotlinByteArray *)v __attribute__((swift_name("append(v_:)")));

/** Appends a sequence vararg of bytes [v] (represented as ints) to the buffer */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)appendV__:(Zkbrain_parserKotlinIntArray *)v __attribute__((swift_name("append(v__:)")));

/** Appends a byte [array] slice ([offset] and [len]) to the current buffer */
- (void)appendArray:(Zkbrain_parserKotlinByteArray *)array offset:(int32_t)offset len:(int32_t)len __attribute__((swift_name("append(array:offset:len:)")));

/** Appends an 8-bits byte [v] to the buffer */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)appendByteV:(int32_t)v __attribute__((swift_name("appendByte(v:)")));

/** Appends a byte [v] to the buffer */
- (void)appendFastV:(int8_t)v __attribute__((swift_name("appendFast(v:)")));

/** Clears/resets this [ByteArrayBuilder] */
- (void)clear __attribute__((swift_name("clear()")));

/** Appends a 32-bit Float [v] to the buffer in [little] or big-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)f32V:(float)v little:(BOOL)little __attribute__((swift_name("f32(v:little:)")));

/** Appends a 32-bit Float [v] to the buffer in big-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)f32BEV:(float)v __attribute__((swift_name("f32BE(v:)")));

/** Appends a 32-bit Float [v] to the buffer in little-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)f32LEV:(float)v __attribute__((swift_name("f32LE(v:)")));

/** Appends a 64-bit Double [v] to the buffer in [little] or big-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)f64V:(double)v little:(BOOL)little __attribute__((swift_name("f64(v:little:)")));

/** Appends a 64-bit Double [v] to the buffer in big-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)f64BEV:(double)v __attribute__((swift_name("f64BE(v:)")));

/** Appends a 64-bit Double [v] to the buffer in little-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)f64LEV:(double)v __attribute__((swift_name("f64LE(v:)")));

/** Appends a 16-bit [v] to the buffer in [little] or big-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)s16V:(int32_t)v little:(BOOL)little __attribute__((swift_name("s16(v:little:)")));

/** Appends a 16-bit [v] to the buffer in big-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)s16BEV:(int32_t)v __attribute__((swift_name("s16BE(v:)")));

/** Appends a 16-bit [v] to the buffer in little-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)s16LEV:(int32_t)v __attribute__((swift_name("s16LE(v:)")));

/** Appends a 24-bit integer [v] to the buffer in [little] or big-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)s24V:(int32_t)v little:(BOOL)little __attribute__((swift_name("s24(v:little:)")));

/** Appends a 24-bit integer [v] to the buffer in big-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)s24BEV:(int32_t)v __attribute__((swift_name("s24BE(v:)")));

/** Appends a 24-bit integer [v] to the buffer in little-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)s24LEV:(int32_t)v __attribute__((swift_name("s24LE(v:)")));

/** Appends a 32-bit Int [v] to the buffer in [little] or big-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)s32V:(int32_t)v little:(BOOL)little __attribute__((swift_name("s32(v:little:)")));

/** Appends a 32-bit Int [v] to the buffer in big-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)s32BEV:(int32_t)v __attribute__((swift_name("s32BE(v:)")));

/** Appends a 32-bit Int [v] to the buffer in little-endian */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)s32LEV:(int32_t)v __attribute__((swift_name("s32LE(v:)")));

/** Appends an 8-bits byte [v] to the buffer */
- (Zkbrain_parserKorlibs_platformByteArrayBuilder *)s8V:(int32_t)v __attribute__((swift_name("s8(v:)")));

/** Converts this [ByteArrayBuilder] to a [ByteArray] with the current [size] */
- (Zkbrain_parserKotlinByteArray *)toByteArray __attribute__((swift_name("toByteArray()")));

/** Current size of the buffer */
@end

__attribute__((swift_name("Korlibs_io_streamAsyncStreamBase")))
@interface Zkbrain_parserKorlibs_io_streamAsyncStreamBase : Zkbrain_parserBase <Zkbrain_parserKorlibs_platformAsyncCloseable, Zkbrain_parserKorlibs_io_streamAsyncRAInputStream, Zkbrain_parserKorlibs_io_streamAsyncRAOutputStream, Zkbrain_parserKorlibs_io_streamAsyncLengthStream>
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)closeWithCompletionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("close(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)getLengthWithCompletionHandler:(void (^)(Zkbrain_parserLong * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("getLength(completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)readPosition:(int64_t)position buffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len completionHandler:(void (^)(Zkbrain_parserInt * _Nullable, NSError * _Nullable))completionHandler __attribute__((swift_name("read(position:buffer:offset:len:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)setLengthValue:(int64_t)value completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("setLength(value:completionHandler:)")));

/**
 * @note This method converts instances of CancellationException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (void)writePosition:(int64_t)position buffer:(Zkbrain_parserKotlinByteArray *)buffer offset:(int32_t)offset len:(int32_t)len completionHandler:(void (^)(NSError * _Nullable))completionHandler __attribute__((swift_name("write(position:buffer:offset:len:completionHandler:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinLongProgression.Companion")))
@interface Zkbrain_parserKotlinLongProgressionCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserKotlinLongProgressionCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (Zkbrain_parserKotlinLongProgression *)fromClosedRangeRangeStart:(int64_t)rangeStart rangeEnd:(int64_t)rangeEnd step:(int64_t)step __attribute__((swift_name("fromClosedRange(rangeStart:rangeEnd:step:)")));
@end

__attribute__((swift_name("KotlinLongIterator")))
@interface Zkbrain_parserKotlinLongIterator : Zkbrain_parserBase <Zkbrain_parserKotlinIterator>
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (Zkbrain_parserLong *)next __attribute__((swift_name("next()")));
- (int64_t)nextLong __attribute__((swift_name("nextLong()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinLongRange.Companion")))
@interface Zkbrain_parserKotlinLongRangeCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserKotlinLongRangeCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) Zkbrain_parserKotlinLongRange *EMPTY __attribute__((swift_name("EMPTY")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinIntProgression.Companion")))
@interface Zkbrain_parserKotlinIntProgressionCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserKotlinIntProgressionCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (Zkbrain_parserKotlinIntProgression *)fromClosedRangeRangeStart:(int32_t)rangeStart rangeEnd:(int32_t)rangeEnd step:(int32_t)step __attribute__((swift_name("fromClosedRange(rangeStart:rangeEnd:step:)")));
@end

__attribute__((swift_name("KotlinIntIterator")))
@interface Zkbrain_parserKotlinIntIterator : Zkbrain_parserBase <Zkbrain_parserKotlinIterator>
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (Zkbrain_parserInt *)next __attribute__((swift_name("next()")));
- (int32_t)nextInt __attribute__((swift_name("nextInt()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinIntRange.Companion")))
@interface Zkbrain_parserKotlinIntRangeCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserKotlinIntRangeCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) Zkbrain_parserKotlinIntRange *EMPTY __attribute__((swift_name("EMPTY")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
@end

__attribute__((swift_name("Korlibs_io_vfsVfsFileKind")))
@protocol Zkbrain_parserKorlibs_io_vfsVfsFileKind <Zkbrain_parserKorlibs_io_vfsVfsAttribute>
@required
@property (readonly) NSString *name __attribute__((swift_name("name")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Korlibs_io_vfsFinalVfsFile")))
@interface Zkbrain_parserKorlibs_io_vfsFinalVfsFile : Zkbrain_parserBase
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfsFile *file __attribute__((swift_name("file")));
@property (readonly) NSString *path __attribute__((swift_name("path")));
@property (readonly) Zkbrain_parserKorlibs_io_vfsVfs *vfs __attribute__((swift_name("vfs")));
- (instancetype)initWithFile:(Zkbrain_parserKorlibs_io_vfsVfsFile *)file __attribute__((swift_name("init(file:)"))) __attribute__((objc_designated_initializer));
- (instancetype)initWithVfs:(Zkbrain_parserKorlibs_io_vfsVfs *)vfs path:(NSString *)path __attribute__((swift_name("init(vfs:path:)"))) __attribute__((objc_designated_initializer));
- (Zkbrain_parserKorlibs_io_vfsFinalVfsFile *)doCopyFile:(Zkbrain_parserKorlibs_io_vfsVfsFile *)file __attribute__((swift_name("doCopy(file:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)description __attribute__((swift_name("description()")));
@end

__attribute__((swift_name("KotlinKDeclarationContainer")))
@protocol Zkbrain_parserKotlinKDeclarationContainer
@required
@end

__attribute__((swift_name("KotlinKAnnotatedElement")))
@protocol Zkbrain_parserKotlinKAnnotatedElement
@required
@end


/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.1")
*/
__attribute__((swift_name("KotlinKClassifier")))
@protocol Zkbrain_parserKotlinKClassifier
@required
@end

__attribute__((swift_name("KotlinKClass")))
@protocol Zkbrain_parserKotlinKClass <Zkbrain_parserKotlinKDeclarationContainer, Zkbrain_parserKotlinKAnnotatedElement, Zkbrain_parserKotlinKClassifier>
@required

/**
 * @note annotations
 *   kotlin.SinceKotlin(version="1.1")
*/
- (BOOL)isInstanceValue:(id _Nullable)value __attribute__((swift_name("isInstance(value:)")));
@property (readonly) NSString * _Nullable qualifiedName __attribute__((swift_name("qualifiedName")));
@property (readonly) NSString * _Nullable simpleName __attribute__((swift_name("simpleName")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Korlibs_io_vfsVfs.FileEventKind")))
@interface Zkbrain_parserKorlibs_io_vfsVfsFileEventKind : Zkbrain_parserKotlinEnum<Zkbrain_parserKorlibs_io_vfsVfsFileEventKind *>
@property (class, readonly) Zkbrain_parserKorlibs_io_vfsVfsFileEventKind *deleted __attribute__((swift_name("deleted")));
@property (class, readonly) Zkbrain_parserKorlibs_io_vfsVfsFileEventKind *modified __attribute__((swift_name("modified")));
@property (class, readonly) Zkbrain_parserKorlibs_io_vfsVfsFileEventKind *created __attribute__((swift_name("created")));
@property (class, readonly) Zkbrain_parserKorlibs_io_vfsVfsFileEventKind *renamed __attribute__((swift_name("renamed")));
@property (class, readonly) NSArray<Zkbrain_parserKorlibs_io_vfsVfsFileEventKind *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserKorlibs_io_vfsVfsFileEventKind *> *)values __attribute__((swift_name("values()")));
@end


/**
 * Class representing JSON primitive value.
 * JSON primitives include numbers, strings, booleans and special null value [JsonNull].
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_jsonJsonPrimitive.Companion")))
@interface Zkbrain_parserKotlinx_serialization_jsonJsonPrimitiveCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserKotlinx_serialization_jsonJsonPrimitiveCompanion *shared __attribute__((swift_name("shared")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Class representing JSON primitive value.
 * JSON primitives include numbers, strings, booleans and special null value [JsonNull].
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));

/**
 * Class representing JSON primitive value.
 * JSON primitives include numbers, strings, booleans and special null value [JsonNull].
 */
- (id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("serializer()")));
@end


/**
 * [CompositeEncoder] is a part of encoding process that is bound to a particular structured part of
 * the serialized form, described by the serial descriptor passed to [Encoder.beginStructure].
 *
 * All `encode*` methods have `index` and `serialDescriptor` parameters with a strict semantics and constraints:
 *   * `descriptor` is always the same as one used in [Encoder.beginStructure]. While this parameter may seem redundant,
 *      it is required for efficient serialization process to avoid excessive field spilling.
 *      If you are writing your own format, you can safely ignore this parameter and use one used in `beginStructure`
 *      for simplicity.
 *   * `index` of the element being encoded. This element at this index in the descriptor should be associated with
 *      the one being written.
 *
 * The symmetric interface for the deserialization process is [CompositeDecoder].
 *
 * ### Not stable for inheritance
 *
 * `CompositeEncoder` interface is not stable for inheritance in 3rd party libraries, as new methods
 * might be added to this interface or contracts of the existing methods can be changed.
 */
__attribute__((swift_name("Kotlinx_serialization_coreCompositeEncoder")))
@protocol Zkbrain_parserKotlinx_serialization_coreCompositeEncoder
@required

/**
 * Encodes a boolean [value] associated with an element at the given [index] in [serial descriptor][descriptor].
 * The element at the given [index] should have [PrimitiveKind.BOOLEAN] kind.
 */
- (void)encodeBooleanElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index value:(BOOL)value __attribute__((swift_name("encodeBooleanElement(descriptor:index:value:)")));

/**
 * Encodes a single byte [value] associated with an element at the given [index] in [serial descriptor][descriptor].
 * The element at the given [index] should have [PrimitiveKind.BYTE] kind.
 */
- (void)encodeByteElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index value:(int8_t)value __attribute__((swift_name("encodeByteElement(descriptor:index:value:)")));

/**
 * Encodes a 16-bit unicode character [value] associated with an element at the given [index] in [serial descriptor][descriptor].
 * The element at the given [index] should have [PrimitiveKind.CHAR] kind.
 */
- (void)encodeCharElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index value:(unichar)value __attribute__((swift_name("encodeCharElement(descriptor:index:value:)")));

/**
 * Encodes a 64-bit IEEE 754 floating point [value] associated with an element
 * at the given [index] in [serial descriptor][descriptor].
 * The element at the given [index] should have [PrimitiveKind.DOUBLE] kind.
 */
- (void)encodeDoubleElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index value:(double)value __attribute__((swift_name("encodeDoubleElement(descriptor:index:value:)")));

/**
 * Encodes a 32-bit IEEE 754 floating point [value] associated with an element
 * at the given [index] in [serial descriptor][descriptor].
 * The element at the given [index] should have [PrimitiveKind.FLOAT] kind.
 */
- (void)encodeFloatElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index value:(float)value __attribute__((swift_name("encodeFloatElement(descriptor:index:value:)")));

/**
 * Returns [Encoder] for decoding an underlying type of a value class in an inline manner.
 * Serializable value class is described by the [child descriptor][SerialDescriptor.getElementDescriptor]
 * of given [descriptor] at [index].
 *
 * Namely, for the `@Serializable @JvmInline value class MyInt(val my: Int)`,
 * and `@Serializable class MyData(val myInt: MyInt)` the following sequence is used:
 * ```
 * thisEncoder.encodeInlineElement(MyData.serializer.descriptor, 0).encodeInt(my)
 * ```
 *
 * This method provides an opportunity for the optimization to avoid boxing of a carried value
 * and its invocation should be equivalent to the following:
 * ```
 * thisEncoder.encodeSerializableElement(MyData.serializer.descriptor, 0, MyInt.serializer(), myInt)
 * ```
 *
 * Current encoder may return any other instance of [Encoder] class, depending on provided descriptor.
 * For example, when this function is called on Json encoder with descriptor that has
 * `UInt.serializer().descriptor` at the given [index], the returned encoder is able
 * to encode unsigned integers.
 *
 * Note that this function returns [Encoder] instead of the [CompositeEncoder]
 * because value classes always have the single property.
 * Calling [Encoder.beginStructure] on returned instance leads to an unspecified behavior and, in general, is prohibited.
 *
 * @see Encoder.encodeInline
 * @see SerialDescriptor.getElementDescriptor
 */
- (id<Zkbrain_parserKotlinx_serialization_coreEncoder>)encodeInlineElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("encodeInlineElement(descriptor:index:)")));

/**
 * Encodes a 32-bit integer [value] associated with an element at the given [index] in [serial descriptor][descriptor].
 * The element at the given [index] should have [PrimitiveKind.INT] kind.
 */
- (void)encodeIntElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index value:(int32_t)value __attribute__((swift_name("encodeIntElement(descriptor:index:value:)")));

/**
 * Encodes a 64-bit integer [value] associated with an element at the given [index] in [serial descriptor][descriptor].
 * The element at the given [index] should have [PrimitiveKind.LONG] kind.
 */
- (void)encodeLongElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index value:(int64_t)value __attribute__((swift_name("encodeLongElement(descriptor:index:value:)")));

/**
 * Delegates nullable [value] encoding of the type [T] to the given [serializer].
 * [value] is associated with an element at the given [index] in [serial descriptor][descriptor].
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (void)encodeNullableSerializableElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index serializer:(id<Zkbrain_parserKotlinx_serialization_coreSerializationStrategy>)serializer value:(id _Nullable)value __attribute__((swift_name("encodeNullableSerializableElement(descriptor:index:serializer:value:)")));

/**
 * Delegates [value] encoding of the type [T] to the given [serializer].
 * [value] is associated with an element at the given [index] in [serial descriptor][descriptor].
 */
- (void)encodeSerializableElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index serializer:(id<Zkbrain_parserKotlinx_serialization_coreSerializationStrategy>)serializer value:(id _Nullable)value __attribute__((swift_name("encodeSerializableElement(descriptor:index:serializer:value:)")));

/**
 * Encodes a 16-bit short [value] associated with an element at the given [index] in [serial descriptor][descriptor].
 * The element at the given [index] should have [PrimitiveKind.SHORT] kind.
 */
- (void)encodeShortElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index value:(int16_t)value __attribute__((swift_name("encodeShortElement(descriptor:index:value:)")));

/**
 * Encodes a string [value] associated with an element at the given [index] in [serial descriptor][descriptor].
 * The element at the given [index] should have [PrimitiveKind.STRING] kind.
 */
- (void)encodeStringElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index value:(NSString *)value __attribute__((swift_name("encodeStringElement(descriptor:index:value:)")));

/**
 * Denotes the end of the structure associated with current encoder.
 * For example, composite encoder of JSON format will write
 * a closing bracket in the underlying input and reduce the number of nesting for pretty printing.
 */
- (void)endStructureDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor __attribute__((swift_name("endStructure(descriptor:)")));

/**
 * Whether the format should encode values that are equal to the default values.
 * This method is used by plugin-generated serializers for properties with default values:
 * ```
 * @Serializable
 * class WithDefault(val int: Int = 42)
 * // serialize method
 * if (value.int != 42 || output.shouldEncodeElementDefault(serialDesc, 0)) {
 *    encoder.encodeIntElement(serialDesc, 0, value.int);
 * }
 * ```
 *
 * This method is never invoked for properties annotated with [EncodeDefault].
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (BOOL)shouldEncodeElementDefaultDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("shouldEncodeElementDefault(descriptor:index:)")));

/**
 * Context of the current serialization process, including contextual and polymorphic serialization and,
 * potentially, a format-specific configuration.
 */
@property (readonly) Zkbrain_parserKotlinx_serialization_coreSerializersModule *serializersModule __attribute__((swift_name("serializersModule")));
@end

__attribute__((swift_name("KotlinAnnotation")))
@protocol Zkbrain_parserKotlinAnnotation
@required
@end


/**
 * [CompositeDecoder] is a part of decoding process that is bound to a particular structured part of
 * the serialized form, described by the serial descriptor passed to [Decoder.beginStructure].
 *
 * Typically, for unordered data, [CompositeDecoder] is used by a serializer withing a [decodeElementIndex]-based
 * loop that decodes all the required data one-by-one in any order and then terminates by calling [endStructure].
 * Please refer to [decodeElementIndex] for example of such loop.
 *
 * All `decode*` methods have `index` and `serialDescriptor` parameters with a strict semantics and constraints:
 *   * `descriptor` argument is always the same as one used in [Decoder.beginStructure].
 *   * `index` of the element being decoded. For [sequential][decodeSequentially] decoding, it is always a monotonic
 *      sequence from `0` to `descriptor.elementsCount` and for indexing-loop it is always an index that [decodeElementIndex]
 *      has returned from the last call.
 *
 * The symmetric interface for the serialization process is [CompositeEncoder].
 *
 * ### Not stable for inheritance
 *
 * `CompositeDecoder` interface is not stable for inheritance in 3rd party libraries, as new methods
 * might be added to this interface or contracts of the existing methods can be changed.
 */
__attribute__((swift_name("Kotlinx_serialization_coreCompositeDecoder")))
@protocol Zkbrain_parserKotlinx_serialization_coreCompositeDecoder
@required

/**
 * Decodes a boolean value from the underlying input.
 * The resulting value is associated with the [descriptor] element at the given [index].
 * The element at the given index should have [PrimitiveKind.BOOLEAN] kind.
 */
- (BOOL)decodeBooleanElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("decodeBooleanElement(descriptor:index:)")));

/**
 * Decodes a single byte value from the underlying input.
 * The resulting value is associated with the [descriptor] element at the given [index].
 * The element at the given index should have [PrimitiveKind.BYTE] kind.
 */
- (int8_t)decodeByteElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("decodeByteElement(descriptor:index:)")));

/**
 * Decodes a 16-bit unicode character value from the underlying input.
 * The resulting value is associated with the [descriptor] element at the given [index].
 * The element at the given index should have [PrimitiveKind.CHAR] kind.
 */
- (unichar)decodeCharElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("decodeCharElement(descriptor:index:)")));

/**
 * Method to decode collection size that may be called before the collection decoding.
 * Collection type includes [Collection], [Map] and [Array] (including primitive arrays).
 * Method can return `-1` if the size is not known in advance, though for [sequential decoding][decodeSequentially]
 * knowing precise size is a mandatory requirement.
 */
- (int32_t)decodeCollectionSizeDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor __attribute__((swift_name("decodeCollectionSize(descriptor:)")));

/**
 * Decodes a 64-bit IEEE 754 floating point value from the underlying input.
 * The resulting value is associated with the [descriptor] element at the given [index].
 * The element at the given index should have [PrimitiveKind.DOUBLE] kind.
 */
- (double)decodeDoubleElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("decodeDoubleElement(descriptor:index:)")));

/**
 *  Decodes the index of the next element to be decoded.
 *  Index represents a position of the current element in the serial descriptor element that can be found
 *  with [SerialDescriptor.getElementIndex].
 *
 *  If this method returns non-negative index, the caller should call one of the `decode*Element` methods
 *  with a resulting index.
 *  Apart from positive values, this method can return [DECODE_DONE] to indicate that no more elements
 *  are left or [UNKNOWN_NAME] to indicate that symbol with an unknown name was encountered.
 *
 * Example of usage:
 * ```
 * class MyPair(i: Int, d: Double)
 *
 * object MyPairSerializer : KSerializer<MyPair> {
 *     // ... other methods omitted
 *
 *    fun deserialize(decoder: Decoder): MyPair {
 *        val composite = decoder.beginStructure(descriptor)
 *        var i: Int? = null
 *        var d: Double? = null
 *        while (true) {
 *            when (val index = composite.decodeElementIndex(descriptor)) {
 *                0 -> i = composite.decodeIntElement(descriptor, 0)
 *                1 -> d = composite.decodeDoubleElement(descriptor, 1)
 *                DECODE_DONE -> break // Input is over
 *                else -> error("Unexpected index: $index)
 *            }
 *        }
 *        composite.endStructure(descriptor)
 *        require(i != null && d != null)
 *        return MyPair(i, d)
 *    }
 * }
 * ```
 * This example is a rough equivalent of what serialization plugin generates for serializable pair class.
 *
 * The need in such a loop comes from unstructured nature of most serialization formats.
 * For example, JSON for the following input `{"d": 2.0, "i": 1}`, will first read `d` key with index `1`
 * and only after `i` with the index `0`.
 *
 * A potential implementation of this method for JSON format can be the following:
 * ```
 * fun decodeElementIndex(descriptor: SerialDescriptor): Int {
 *     // Ignore arrays
 *     val nextKey: String? = myStringJsonParser.nextKey()
 *     if (nextKey == null) return DECODE_DONE
 *     return descriptor.getElementIndex(nextKey) // getElementIndex can return UNKNOWN_NAME
 * }
 * ```
 *
 * If [decodeSequentially] returns `true`, the caller might skip calling this method.
 */
- (int32_t)decodeElementIndexDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor __attribute__((swift_name("decodeElementIndex(descriptor:)")));

/**
 * Decodes a 32-bit IEEE 754 floating point value from the underlying input.
 * The resulting value is associated with the [descriptor] element at the given [index].
 * The element at the given index should have [PrimitiveKind.FLOAT] kind.
 */
- (float)decodeFloatElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("decodeFloatElement(descriptor:index:)")));

/**
 * Returns [Decoder] for decoding an underlying type of a value class in an inline manner.
 * Serializable value class is described by the [child descriptor][SerialDescriptor.getElementDescriptor]
 * of given [descriptor] at [index].
 *
 * Namely, for the `@Serializable @JvmInline value class MyInt(val my: Int)`,
 * and `@Serializable class MyData(val myInt: MyInt)` the following sequence is used:
 * ```
 * thisDecoder.decodeInlineElement(MyData.serializer().descriptor, 0).decodeInt()
 * ```
 *
 * This method provides an opportunity for the optimization to avoid boxing of a carried value
 * and its invocation should be equivalent to the following:
 * ```
 * thisDecoder.decodeSerializableElement(MyData.serializer.descriptor, 0, MyInt.serializer())
 * ```
 *
 * Current decoder may return any other instance of [Decoder] class, depending on the provided descriptor.
 * For example, when this function is called on `Json` decoder with descriptor that has
 * `UInt.serializer().descriptor` at the given [index], the returned decoder is able
 * to decode unsigned integers.
 *
 * Note that this function returns [Decoder] instead of the [CompositeDecoder]
 * because value classes always have the single property.
 * Calling [Decoder.beginStructure] on returned instance leads to an unspecified behavior and, in general, is prohibited.
 *
 * @see Decoder.decodeInline
 * @see SerialDescriptor.getElementDescriptor
 */
- (id<Zkbrain_parserKotlinx_serialization_coreDecoder>)decodeInlineElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("decodeInlineElement(descriptor:index:)")));

/**
 * Decodes a 32-bit integer value from the underlying input.
 * The resulting value is associated with the [descriptor] element at the given [index].
 * The element at the given index should have [PrimitiveKind.INT] kind.
 */
- (int32_t)decodeIntElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("decodeIntElement(descriptor:index:)")));

/**
 * Decodes a 64-bit integer value from the underlying input.
 * The resulting value is associated with the [descriptor] element at the given [index].
 * The element at the given index should have [PrimitiveKind.LONG] kind.
 */
- (int64_t)decodeLongElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("decodeLongElement(descriptor:index:)")));

/**
 * Decodes nullable value of the type [T] with the given [deserializer].
 *
 * If value at given [index] was already decoded with previous [decodeSerializableElement] call with the same index,
 * [previousValue] would contain a previously decoded value.
 * This parameter can be used to aggregate multiple values of the given property to the only one.
 * Implementation can safely ignore it and return a new value, efficiently using 'the last one wins' strategy,
 * or apply format-specific aggregating strategies, e.g. appending scattered Protobuf lists to a single one.
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (id _Nullable)decodeNullableSerializableElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index deserializer:(id<Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy>)deserializer previousValue:(id _Nullable)previousValue __attribute__((swift_name("decodeNullableSerializableElement(descriptor:index:deserializer:previousValue:)")));

/**
 * Checks whether the current decoder supports strictly ordered decoding of the data
 * without calling to [decodeElementIndex].
 * If the method returns `true`, the caller might skip [decodeElementIndex] calls
 * and start invoking `decode*Element` directly, incrementing the index of the element one by one.
 * This method can be called by serializers (either generated or user-defined) as a performance optimization,
 * but there is no guarantee that the method will be ever called. Practically, it means that implementations
 * that may benefit from sequential decoding should also support a regular [decodeElementIndex]-based decoding as well.
 *
 * Example of usage:
 * ```
 * class MyPair(i: Int, d: Double)
 *
 * object MyPairSerializer : KSerializer<MyPair> {
 *     // ... other methods omitted
 *
 *    fun deserialize(decoder: Decoder): MyPair {
 *        val composite = decoder.beginStructure(descriptor)
 *        if (composite.decodeSequentially()) {
 *            val i = composite.decodeIntElement(descriptor, index = 0) // Mind the sequential indexing
 *            val d = composite.decodeIntElement(descriptor, index = 1)
 *            composite.endStructure(descriptor)
 *            return MyPair(i, d)
 *        } else {
 *            // Fallback to `decodeElementIndex` loop, refer to its documentation for details
 *        }
 *    }
 * }
 * ```
 * This example is a rough equivalent of what serialization plugin generates for serializable pair class.
 *
 * Sequential decoding is a performance optimization for formats with strictly ordered schema,
 * usually binary ones. Regular formats such as JSON or ProtoBuf cannot use this optimization,
 * because e.g. in the latter example, the same data can be represented both as
 * `{"i": 1, "d": 1.0}` and `{"d": 1.0, "i": 1}` (thus, unordered).
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
- (BOOL)decodeSequentially __attribute__((swift_name("decodeSequentially()")));

/**
 * Decodes value of the type [T] with the given [deserializer].
 *
 * Implementations of [CompositeDecoder] may use their format-specific deserializers
 * for particular data types, e.g. handle [ByteArray] specifically if format is binary.
 *
 * If value at given [index] was already decoded with previous [decodeSerializableElement] call with the same index,
 * [previousValue] would contain a previously decoded value.
 * This parameter can be used to aggregate multiple values of the given property to the only one.
 * Implementation can safely ignore it and return a new value, effectively using 'the last one wins' strategy,
 * or apply format-specific aggregating strategies, e.g. appending scattered Protobuf lists to a single one.
 */
- (id _Nullable)decodeSerializableElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index deserializer:(id<Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy>)deserializer previousValue:(id _Nullable)previousValue __attribute__((swift_name("decodeSerializableElement(descriptor:index:deserializer:previousValue:)")));

/**
 * Decodes a 16-bit short value from the underlying input.
 * The resulting value is associated with the [descriptor] element at the given [index].
 * The element at the given index should have [PrimitiveKind.SHORT] kind.
 */
- (int16_t)decodeShortElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("decodeShortElement(descriptor:index:)")));

/**
 * Decodes a string value from the underlying input.
 * The resulting value is associated with the [descriptor] element at the given [index].
 * The element at the given index should have [PrimitiveKind.STRING] kind.
 */
- (NSString *)decodeStringElementDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor index:(int32_t)index __attribute__((swift_name("decodeStringElement(descriptor:index:)")));

/**
 * Denotes the end of the structure associated with current decoder.
 * For example, composite decoder of JSON format will expect (and parse)
 * a closing bracket in the underlying input.
 */
- (void)endStructureDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor __attribute__((swift_name("endStructure(descriptor:)")));

/**
 * Context of the current decoding process, including contextual and polymorphic serialization and,
 * potentially, a format-specific configuration.
 */
@property (readonly) Zkbrain_parserKotlinx_serialization_coreSerializersModule *serializersModule __attribute__((swift_name("serializersModule")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinNothing")))
@interface Zkbrain_parserKotlinNothing : Zkbrain_parserBase
@end

__attribute__((swift_name("OkioTimeout")))
@interface Zkbrain_parserOkioTimeout : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserOkioTimeoutCompanion *companion __attribute__((swift_name("companion")));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OkioBuffer")))
@interface Zkbrain_parserOkioBuffer : Zkbrain_parserBase <Zkbrain_parserOkioBufferedSource, Zkbrain_parserOkioBufferedSink>
@property (readonly) Zkbrain_parserOkioBuffer *buffer __attribute__((swift_name("buffer")));
@property (readonly) int64_t size __attribute__((swift_name("size")));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (void)clear __attribute__((swift_name("clear()")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)closeAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("close()")));
- (int64_t)completeSegmentByteCount __attribute__((swift_name("completeSegmentByteCount()")));
- (Zkbrain_parserOkioBuffer *)doCopy __attribute__((swift_name("doCopy()")));
- (Zkbrain_parserOkioBuffer *)doCopyToOut:(Zkbrain_parserOkioBuffer *)out offset:(int64_t)offset __attribute__((swift_name("doCopyTo(out:offset:)")));
- (Zkbrain_parserOkioBuffer *)doCopyToOut:(Zkbrain_parserOkioBuffer *)out offset:(int64_t)offset byteCount:(int64_t)byteCount __attribute__((swift_name("doCopyTo(out:offset:byteCount:)")));
- (Zkbrain_parserOkioBuffer *)emit __attribute__((swift_name("emit()")));
- (Zkbrain_parserOkioBuffer *)emitCompleteSegments __attribute__((swift_name("emitCompleteSegments()")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (BOOL)exhausted __attribute__((swift_name("exhausted()")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)flushAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("flush()")));
- (int8_t)getPos:(int64_t)pos __attribute__((swift_name("get(pos:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));

/** Returns the 160-bit SHA-1 HMAC of this buffer.  */
- (Zkbrain_parserOkioByteString *)hmacSha1Key:(Zkbrain_parserOkioByteString *)key __attribute__((swift_name("hmacSha1(key:)")));

/** Returns the 256-bit SHA-256 HMAC of this buffer.  */
- (Zkbrain_parserOkioByteString *)hmacSha256Key:(Zkbrain_parserOkioByteString *)key __attribute__((swift_name("hmacSha256(key:)")));

/** Returns the 512-bit SHA-512 HMAC of this buffer.  */
- (Zkbrain_parserOkioByteString *)hmacSha512Key:(Zkbrain_parserOkioByteString *)key __attribute__((swift_name("hmacSha512(key:)")));
- (int64_t)indexOfB:(int8_t)b __attribute__((swift_name("indexOf(b:)")));
- (int64_t)indexOfBytes:(Zkbrain_parserOkioByteString *)bytes __attribute__((swift_name("indexOf(bytes:)")));
- (int64_t)indexOfB:(int8_t)b fromIndex:(int64_t)fromIndex __attribute__((swift_name("indexOf(b:fromIndex:)")));
- (int64_t)indexOfBytes:(Zkbrain_parserOkioByteString *)bytes fromIndex:(int64_t)fromIndex __attribute__((swift_name("indexOf(bytes:fromIndex:)")));
- (int64_t)indexOfB:(int8_t)b fromIndex:(int64_t)fromIndex toIndex:(int64_t)toIndex __attribute__((swift_name("indexOf(b:fromIndex:toIndex:)")));
- (int64_t)indexOfBytes:(Zkbrain_parserOkioByteString *)bytes fromIndex:(int64_t)fromIndex toIndex:(int64_t)toIndex __attribute__((swift_name("indexOf(bytes:fromIndex:toIndex:)")));
- (int64_t)indexOfElementTargetBytes:(Zkbrain_parserOkioByteString *)targetBytes __attribute__((swift_name("indexOfElement(targetBytes:)")));
- (int64_t)indexOfElementTargetBytes:(Zkbrain_parserOkioByteString *)targetBytes fromIndex:(int64_t)fromIndex __attribute__((swift_name("indexOfElement(targetBytes:fromIndex:)")));
- (Zkbrain_parserOkioByteString *)md5 __attribute__((swift_name("md5()")));
- (id<Zkbrain_parserOkioBufferedSource>)peek __attribute__((swift_name("peek()")));
- (BOOL)rangeEqualsOffset:(int64_t)offset bytes:(Zkbrain_parserOkioByteString *)bytes __attribute__((swift_name("rangeEquals(offset:bytes:)")));
- (BOOL)rangeEqualsOffset:(int64_t)offset bytes:(Zkbrain_parserOkioByteString *)bytes bytesOffset:(int32_t)bytesOffset byteCount:(int32_t)byteCount __attribute__((swift_name("rangeEquals(offset:bytes:bytesOffset:byteCount:)")));
- (int32_t)readSink:(Zkbrain_parserKotlinByteArray *)sink __attribute__((swift_name("read(sink:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (int64_t)readSink:(Zkbrain_parserOkioBuffer *)sink byteCount:(int64_t)byteCount error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("read(sink:byteCount:)"))) __attribute__((swift_error(nonnull_error)));
- (int32_t)readSink:(Zkbrain_parserKotlinByteArray *)sink offset:(int32_t)offset byteCount:(int32_t)byteCount __attribute__((swift_name("read(sink:offset:byteCount:)")));
- (int64_t)readAllSink:(id<Zkbrain_parserOkioSink>)sink __attribute__((swift_name("readAll(sink:)")));
- (Zkbrain_parserOkioBufferUnsafeCursor *)readAndWriteUnsafeUnsafeCursor:(Zkbrain_parserOkioBufferUnsafeCursor *)unsafeCursor __attribute__((swift_name("readAndWriteUnsafe(unsafeCursor:)")));
- (int8_t)readByte __attribute__((swift_name("readByte()")));
- (Zkbrain_parserKotlinByteArray *)readByteArray __attribute__((swift_name("readByteArray()")));
- (Zkbrain_parserKotlinByteArray *)readByteArrayByteCount:(int64_t)byteCount __attribute__((swift_name("readByteArray(byteCount:)")));
- (Zkbrain_parserOkioByteString *)readByteString __attribute__((swift_name("readByteString()")));
- (Zkbrain_parserOkioByteString *)readByteStringByteCount:(int64_t)byteCount __attribute__((swift_name("readByteString(byteCount:)")));
- (int64_t)readDecimalLong __attribute__((swift_name("readDecimalLong()")));
- (void)readFullySink:(Zkbrain_parserKotlinByteArray *)sink __attribute__((swift_name("readFully(sink:)")));
- (void)readFullySink:(Zkbrain_parserOkioBuffer *)sink byteCount:(int64_t)byteCount __attribute__((swift_name("readFully(sink:byteCount:)")));
- (int64_t)readHexadecimalUnsignedLong __attribute__((swift_name("readHexadecimalUnsignedLong()")));
- (int32_t)readInt __attribute__((swift_name("readInt()")));
- (int32_t)readIntLe __attribute__((swift_name("readIntLe()")));
- (int64_t)readLong __attribute__((swift_name("readLong()")));
- (int64_t)readLongLe __attribute__((swift_name("readLongLe()")));
- (int16_t)readShort __attribute__((swift_name("readShort()")));
- (int16_t)readShortLe __attribute__((swift_name("readShortLe()")));
- (Zkbrain_parserOkioBufferUnsafeCursor *)readUnsafeUnsafeCursor:(Zkbrain_parserOkioBufferUnsafeCursor *)unsafeCursor __attribute__((swift_name("readUnsafe(unsafeCursor:)")));
- (NSString *)readUtf8 __attribute__((swift_name("readUtf8()")));
- (NSString *)readUtf8ByteCount:(int64_t)byteCount __attribute__((swift_name("readUtf8(byteCount:)")));
- (int32_t)readUtf8CodePoint __attribute__((swift_name("readUtf8CodePoint()")));
- (NSString * _Nullable)readUtf8Line __attribute__((swift_name("readUtf8Line()")));
- (NSString *)readUtf8LineStrict __attribute__((swift_name("readUtf8LineStrict()")));
- (NSString *)readUtf8LineStrictLimit:(int64_t)limit __attribute__((swift_name("readUtf8LineStrict(limit:)")));
- (BOOL)requestByteCount:(int64_t)byteCount __attribute__((swift_name("request(byteCount:)")));
- (void)requireByteCount:(int64_t)byteCount __attribute__((swift_name("require(byteCount:)")));
- (int32_t)selectOptions:(NSArray<Zkbrain_parserOkioByteString *> *)options __attribute__((swift_name("select(options:)")));
- (id _Nullable)selectOptions_:(NSArray<id> *)options __attribute__((swift_name("select(options_:)")));
- (Zkbrain_parserOkioByteString *)sha1 __attribute__((swift_name("sha1()")));
- (Zkbrain_parserOkioByteString *)sha256 __attribute__((swift_name("sha256()")));
- (Zkbrain_parserOkioByteString *)sha512 __attribute__((swift_name("sha512()")));
- (void)skipByteCount:(int64_t)byteCount __attribute__((swift_name("skip(byteCount:)")));
- (Zkbrain_parserOkioByteString *)snapshot __attribute__((swift_name("snapshot()")));
- (Zkbrain_parserOkioByteString *)snapshotByteCount:(int32_t)byteCount __attribute__((swift_name("snapshot(byteCount:)")));
- (Zkbrain_parserOkioTimeout *)timeout __attribute__((swift_name("timeout()")));

/**
 * Returns a human-readable string that describes the contents of this buffer. Typically this
 * is a string like `[text=Hello]` or `[hex=0000ffff]`.
 */
- (NSString *)description __attribute__((swift_name("description()")));
- (Zkbrain_parserOkioBuffer *)writeSource:(Zkbrain_parserKotlinByteArray *)source __attribute__((swift_name("write(source:)")));
- (Zkbrain_parserOkioBuffer *)writeByteString:(Zkbrain_parserOkioByteString *)byteString __attribute__((swift_name("write(byteString:)")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)writeSource:(Zkbrain_parserOkioBuffer *)source byteCount:(int64_t)byteCount error:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("write(source:byteCount:)")));
- (Zkbrain_parserOkioBuffer *)writeSource:(id<Zkbrain_parserOkioSource>)source byteCount:(int64_t)byteCount __attribute__((swift_name("write(source:byteCount_:)")));
- (Zkbrain_parserOkioBuffer *)writeSource:(Zkbrain_parserKotlinByteArray *)source offset:(int32_t)offset byteCount:(int32_t)byteCount __attribute__((swift_name("write(source:offset:byteCount:)")));
- (Zkbrain_parserOkioBuffer *)writeByteString:(Zkbrain_parserOkioByteString *)byteString offset:(int32_t)offset byteCount:(int32_t)byteCount __attribute__((swift_name("write(byteString:offset:byteCount:)")));
- (int64_t)writeAllSource:(id<Zkbrain_parserOkioSource>)source __attribute__((swift_name("writeAll(source:)")));
- (Zkbrain_parserOkioBuffer *)writeByteB:(int32_t)b __attribute__((swift_name("writeByte(b:)")));
- (Zkbrain_parserOkioBuffer *)writeDecimalLongV:(int64_t)v __attribute__((swift_name("writeDecimalLong(v:)")));
- (Zkbrain_parserOkioBuffer *)writeHexadecimalUnsignedLongV:(int64_t)v __attribute__((swift_name("writeHexadecimalUnsignedLong(v:)")));
- (Zkbrain_parserOkioBuffer *)writeIntI:(int32_t)i __attribute__((swift_name("writeInt(i:)")));
- (Zkbrain_parserOkioBuffer *)writeIntLeI:(int32_t)i __attribute__((swift_name("writeIntLe(i:)")));
- (Zkbrain_parserOkioBuffer *)writeLongV:(int64_t)v __attribute__((swift_name("writeLong(v:)")));
- (Zkbrain_parserOkioBuffer *)writeLongLeV:(int64_t)v __attribute__((swift_name("writeLongLe(v:)")));
- (Zkbrain_parserOkioBuffer *)writeShortS:(int32_t)s __attribute__((swift_name("writeShort(s:)")));
- (Zkbrain_parserOkioBuffer *)writeShortLeS:(int32_t)s __attribute__((swift_name("writeShortLe(s:)")));
- (Zkbrain_parserOkioBuffer *)writeUtf8String:(NSString *)string __attribute__((swift_name("writeUtf8(string:)")));
- (Zkbrain_parserOkioBuffer *)writeUtf8String:(NSString *)string beginIndex:(int32_t)beginIndex endIndex:(int32_t)endIndex __attribute__((swift_name("writeUtf8(string:beginIndex:endIndex:)")));
- (Zkbrain_parserOkioBuffer *)writeUtf8CodePointCodePoint:(int32_t)codePoint __attribute__((swift_name("writeUtf8CodePoint(codePoint:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OkioPath.Companion")))
@interface Zkbrain_parserOkioPathCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserOkioPathCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) NSString *DIRECTORY_SEPARATOR __attribute__((swift_name("DIRECTORY_SEPARATOR")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (Zkbrain_parserOkioPath *)toPath:(NSString *)receiver normalize:(BOOL)normalize __attribute__((swift_name("toPath(_:normalize:)")));
@end

__attribute__((swift_name("OkioByteString")))
@interface Zkbrain_parserOkioByteString : Zkbrain_parserBase <Zkbrain_parserKotlinComparable>
@property (class, readonly, getter=companion) Zkbrain_parserOkioByteStringCompanion *companion __attribute__((swift_name("companion")));
@property (readonly) int32_t size __attribute__((swift_name("size")));
- (NSString *)base64 __attribute__((swift_name("base64()")));
- (NSString *)base64Url __attribute__((swift_name("base64Url()")));
- (int32_t)compareToOther:(Zkbrain_parserOkioByteString *)other __attribute__((swift_name("compareTo(other:)")));
- (void)doCopyIntoOffset:(int32_t)offset target:(Zkbrain_parserKotlinByteArray *)target targetOffset:(int32_t)targetOffset byteCount:(int32_t)byteCount __attribute__((swift_name("doCopyInto(offset:target:targetOffset:byteCount:)")));
- (BOOL)endsWithSuffix:(Zkbrain_parserKotlinByteArray *)suffix __attribute__((swift_name("endsWith(suffix:)")));
- (BOOL)endsWithSuffix_:(Zkbrain_parserOkioByteString *)suffix __attribute__((swift_name("endsWith(suffix_:)")));
- (BOOL)isEqual:(id _Nullable)other __attribute__((swift_name("isEqual(_:)")));
- (int8_t)getIndex_:(int32_t)index __attribute__((swift_name("get(index_:)")));
- (NSUInteger)hash __attribute__((swift_name("hash()")));
- (NSString *)hex __attribute__((swift_name("hex()")));

/** Returns the 160-bit SHA-1 HMAC of this byte string.  */
- (Zkbrain_parserOkioByteString *)hmacSha1Key:(Zkbrain_parserOkioByteString *)key __attribute__((swift_name("hmacSha1(key:)")));

/** Returns the 256-bit SHA-256 HMAC of this byte string.  */
- (Zkbrain_parserOkioByteString *)hmacSha256Key:(Zkbrain_parserOkioByteString *)key __attribute__((swift_name("hmacSha256(key:)")));

/** Returns the 512-bit SHA-512 HMAC of this byte string.  */
- (Zkbrain_parserOkioByteString *)hmacSha512Key:(Zkbrain_parserOkioByteString *)key __attribute__((swift_name("hmacSha512(key:)")));
- (int32_t)indexOfOther:(Zkbrain_parserKotlinByteArray *)other fromIndex:(int32_t)fromIndex __attribute__((swift_name("indexOf(other:fromIndex:)")));
- (int32_t)indexOfOther:(Zkbrain_parserOkioByteString *)other fromIndex_:(int32_t)fromIndex __attribute__((swift_name("indexOf(other:fromIndex_:)")));
- (int32_t)lastIndexOfOther:(Zkbrain_parserKotlinByteArray *)other fromIndex:(int32_t)fromIndex __attribute__((swift_name("lastIndexOf(other:fromIndex:)")));
- (int32_t)lastIndexOfOther:(Zkbrain_parserOkioByteString *)other fromIndex_:(int32_t)fromIndex __attribute__((swift_name("lastIndexOf(other:fromIndex_:)")));
- (Zkbrain_parserOkioByteString *)md5 __attribute__((swift_name("md5()")));
- (BOOL)rangeEqualsOffset:(int32_t)offset other:(Zkbrain_parserKotlinByteArray *)other otherOffset:(int32_t)otherOffset byteCount:(int32_t)byteCount __attribute__((swift_name("rangeEquals(offset:other:otherOffset:byteCount:)")));
- (BOOL)rangeEqualsOffset:(int32_t)offset other:(Zkbrain_parserOkioByteString *)other otherOffset:(int32_t)otherOffset byteCount_:(int32_t)byteCount __attribute__((swift_name("rangeEquals(offset:other:otherOffset:byteCount_:)")));
- (Zkbrain_parserOkioByteString *)sha1 __attribute__((swift_name("sha1()")));
- (Zkbrain_parserOkioByteString *)sha256 __attribute__((swift_name("sha256()")));
- (Zkbrain_parserOkioByteString *)sha512 __attribute__((swift_name("sha512()")));
- (BOOL)startsWithPrefix:(Zkbrain_parserKotlinByteArray *)prefix __attribute__((swift_name("startsWith(prefix:)")));
- (BOOL)startsWithPrefix_:(Zkbrain_parserOkioByteString *)prefix __attribute__((swift_name("startsWith(prefix_:)")));
- (Zkbrain_parserOkioByteString *)substringBeginIndex:(int32_t)beginIndex endIndex:(int32_t)endIndex __attribute__((swift_name("substring(beginIndex:endIndex:)")));
- (Zkbrain_parserOkioByteString *)toAsciiLowercase __attribute__((swift_name("toAsciiLowercase()")));
- (Zkbrain_parserOkioByteString *)toAsciiUppercase __attribute__((swift_name("toAsciiUppercase()")));
- (Zkbrain_parserKotlinByteArray *)toByteArray __attribute__((swift_name("toByteArray()")));

/**
 * Returns a human-readable string that describes the contents of this byte string. Typically this
 * is a string like `[text=Hello]` or `[hex=0000ffff]`.
 */
- (NSString *)description __attribute__((swift_name("description()")));
- (NSString *)utf8 __attribute__((swift_name("utf8()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OkioLock")))
@interface Zkbrain_parserOkioLock : Zkbrain_parserBase
@property (class, readonly, getter=companion) Zkbrain_parserOkioLockCompanion *companion __attribute__((swift_name("companion")));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
@end

__attribute__((swift_name("KotlinCoroutineContextElement")))
@protocol Zkbrain_parserKotlinCoroutineContextElement <Zkbrain_parserKotlinCoroutineContext>
@required
@property (readonly) id<Zkbrain_parserKotlinCoroutineContextKey> key __attribute__((swift_name("key")));
@end

__attribute__((swift_name("KotlinCoroutineContextKey")))
@protocol Zkbrain_parserKotlinCoroutineContextKey
@required
@end


/**
 * [SerializersModuleCollector] can introspect and accumulate content of any [SerializersModule] via [SerializersModule.dumpTo],
 * using a visitor-like pattern: [contextual] and [polymorphic] functions are invoked for each registered serializer.
 *
 * ### Not stable for inheritance
 *
 * `SerializersModuleCollector` interface is not stable for inheritance in 3rd party libraries, as new methods
 * might be added to this interface or contracts of the existing methods can be changed.
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
__attribute__((swift_name("Kotlinx_serialization_coreSerializersModuleCollector")))
@protocol Zkbrain_parserKotlinx_serialization_coreSerializersModuleCollector
@required

/**
 * Accept a provider, associated with generic [kClass] for contextual serialization.
 */
- (void)contextualKClass:(id<Zkbrain_parserKotlinKClass>)kClass provider:(id<Zkbrain_parserKotlinx_serialization_coreKSerializer> (^)(NSArray<id<Zkbrain_parserKotlinx_serialization_coreKSerializer>> *))provider __attribute__((swift_name("contextual(kClass:provider:)")));

/**
 * Accept a serializer, associated with [kClass] for contextual serialization.
 */
- (void)contextualKClass:(id<Zkbrain_parserKotlinKClass>)kClass serializer:(id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)serializer __attribute__((swift_name("contextual(kClass:serializer:)")));

/**
 * Accept a serializer, associated with [actualClass] for polymorphic serialization.
 */
- (void)polymorphicBaseClass:(id<Zkbrain_parserKotlinKClass>)baseClass actualClass:(id<Zkbrain_parserKotlinKClass>)actualClass actualSerializer:(id<Zkbrain_parserKotlinx_serialization_coreKSerializer>)actualSerializer __attribute__((swift_name("polymorphic(baseClass:actualClass:actualSerializer:)")));

/**
 * Accept a default deserializer provider, associated with the [baseClass] for polymorphic deserialization.
 *
 * This function affect only deserialization process. To avoid confusion, it was deprecated and replaced with [polymorphicDefaultDeserializer].
 * To affect serialization process, use [SerializersModuleCollector.polymorphicDefaultSerializer].
 *
 * [defaultDeserializerProvider] is invoked when no polymorphic serializers associated with the `className`
 * in the scope of [baseClass] were found. `className` could be `null` for formats that support nullable class discriminators
 * (currently only `Json` with `useArrayPolymorphism` set to `false`).
 *
 * [defaultDeserializerProvider] can be stateful and lookup a serializer for the missing type dynamically.
 *
 * @see SerializersModuleCollector.polymorphicDefaultDeserializer
 * @see SerializersModuleCollector.polymorphicDefaultSerializer
 */
- (void)polymorphicDefaultBaseClass:(id<Zkbrain_parserKotlinKClass>)baseClass defaultDeserializerProvider:(id<Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy> _Nullable (^)(NSString * _Nullable))defaultDeserializerProvider __attribute__((swift_name("polymorphicDefault(baseClass:defaultDeserializerProvider:)"))) __attribute__((deprecated("Deprecated in favor of function with more precise name: polymorphicDefaultDeserializer")));

/**
 * Accept a default deserializer provider, associated with the [baseClass] for polymorphic deserialization.
 * [defaultDeserializerProvider] is invoked when no polymorphic serializers associated with the `className`
 * in the scope of [baseClass] were found. `className` could be `null` for formats that support nullable class discriminators
 * (currently only `Json` with `useArrayPolymorphism` set to `false`).
 *
 * Default deserializers provider affects only deserialization process. Serializers are accepted in the
 * [SerializersModuleCollector.polymorphicDefaultSerializer] method.
 *
 * [defaultDeserializerProvider] can be stateful and lookup a serializer for the missing type dynamically.
 */
- (void)polymorphicDefaultDeserializerBaseClass:(id<Zkbrain_parserKotlinKClass>)baseClass defaultDeserializerProvider:(id<Zkbrain_parserKotlinx_serialization_coreDeserializationStrategy> _Nullable (^)(NSString * _Nullable))defaultDeserializerProvider __attribute__((swift_name("polymorphicDefaultDeserializer(baseClass:defaultDeserializerProvider:)")));

/**
 * Accept a default serializer provider, associated with the [baseClass] for polymorphic serialization.
 * [defaultSerializerProvider] is invoked when no polymorphic serializers for `value` in the scope of [baseClass] were found.
 *
 * Default serializers provider affects only serialization process. Deserializers are accepted in the
 * [SerializersModuleCollector.polymorphicDefaultDeserializer] method.
 *
 * [defaultSerializerProvider] can be stateful and lookup a serializer for the missing type dynamically.
 */
- (void)polymorphicDefaultSerializerBaseClass:(id<Zkbrain_parserKotlinKClass>)baseClass defaultSerializerProvider:(id<Zkbrain_parserKotlinx_serialization_coreSerializationStrategy> _Nullable (^)(id))defaultSerializerProvider __attribute__((swift_name("polymorphicDefaultSerializer(baseClass:defaultSerializerProvider:)")));
@end


/**
 * Defines which classes and objects should have their serial name included in the json as so-called class discriminator.
 *
 * Class discriminator is a JSON field added by kotlinx.serialization that has [JsonBuilder.classDiscriminator] as a key (`type` by default),
 * and class' serial name as a value (fully qualified name by default, can be changed with [SerialName] annotation).
 *
 * Class discriminator is important for serializing and deserializing [polymorphic class hierarchies](https://github.com/Kotlin/kotlinx.serialization/blob/master/docs/polymorphism.md#sealed-classes).
 * Default [ClassDiscriminatorMode.POLYMORPHIC] mode adds discriminator only to polymorphic classes.
 * This behavior can be changed to match various JSON schemas.
 *
 * @see JsonBuilder.classDiscriminator
 * @see JsonBuilder.classDiscriminatorMode
 * @see Polymorphic
 * @see PolymorphicSerializer
 */
__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("Kotlinx_serialization_jsonClassDiscriminatorMode")))
@interface Zkbrain_parserKotlinx_serialization_jsonClassDiscriminatorMode : Zkbrain_parserKotlinEnum<Zkbrain_parserKotlinx_serialization_jsonClassDiscriminatorMode *>
@property (class, readonly) Zkbrain_parserKotlinx_serialization_jsonClassDiscriminatorMode *none __attribute__((swift_name("none")));
@property (class, readonly) Zkbrain_parserKotlinx_serialization_jsonClassDiscriminatorMode *allJsonObjects __attribute__((swift_name("allJsonObjects")));
@property (class, readonly) Zkbrain_parserKotlinx_serialization_jsonClassDiscriminatorMode *polymorphic __attribute__((swift_name("polymorphic")));
@property (class, readonly) NSArray<Zkbrain_parserKotlinx_serialization_jsonClassDiscriminatorMode *> *entries __attribute__((swift_name("entries")));
+ (instancetype)alloc __attribute__((unavailable));

/**
 * Defines which classes and objects should have their serial name included in the json as so-called class discriminator.
 *
 * Class discriminator is a JSON field added by kotlinx.serialization that has [JsonBuilder.classDiscriminator] as a key (`type` by default),
 * and class' serial name as a value (fully qualified name by default, can be changed with [SerialName] annotation).
 *
 * Class discriminator is important for serializing and deserializing [polymorphic class hierarchies](https://github.com/Kotlin/kotlinx.serialization/blob/master/docs/polymorphism.md#sealed-classes).
 * Default [ClassDiscriminatorMode.POLYMORPHIC] mode adds discriminator only to polymorphic classes.
 * This behavior can be changed to match various JSON schemas.
 *
 * @see JsonBuilder.classDiscriminator
 * @see JsonBuilder.classDiscriminatorMode
 * @see Polymorphic
 * @see PolymorphicSerializer
 */
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (instancetype)initWithName:(NSString *)name ordinal:(int32_t)ordinal __attribute__((swift_name("init(name:ordinal:)"))) __attribute__((objc_designated_initializer)) __attribute__((unavailable));
+ (Zkbrain_parserKotlinArray<Zkbrain_parserKotlinx_serialization_jsonClassDiscriminatorMode *> *)values __attribute__((swift_name("values()")));
@end


/**
 * Represents naming strategy — a transformer for serial names in a [Json] format.
 * Transformed serial names are used for both serialization and deserialization.
 * A naming strategy is always applied globally in the Json configuration builder
 * (see [JsonBuilder.namingStrategy]).
 *
 * Actual transformation happens in the [serialNameForJson] function.
 * It is possible to apply additional filtering inside the transformer using the `descriptor` parameter in [serialNameForJson].
 *
 * Original serial names are never used after transformation, so they are ignored in a Json input.
 * If the original serial name is present in the Json input but transformed is not,
 * [MissingFieldException] still would be thrown. If one wants to preserve the original serial name for deserialization,
 * one should use the [JsonNames] annotation, as its values are not transformed.
 *
 * ### Common pitfalls in conjunction with other Json features
 *
 * * Due to the nature of kotlinx.serialization framework, naming strategy transformation is applied to all properties regardless
 * of whether their serial name was taken from the property name or provided by @[SerialName] annotation.
 * Effectively, it means one cannot avoid transformation by explicitly specifying the serial name.
 *
 * * Collision of the transformed name with any other (transformed) properties serial names or any alternative names
 * specified with [JsonNames] will lead to a deserialization exception.
 *
 * * Naming strategies do not transform serial names of the types used for the polymorphism, as they always should be specified explicitly.
 * Values from [JsonClassDiscriminator] or global [JsonBuilder.classDiscriminator] also are not altered.
 *
 * ### Controversy about using global naming strategies
 *
 * Global naming strategies have one key trait that makes them a debatable and controversial topic:
 * They are very implicit. It means that by looking only at the definition of the class,
 * it is impossible to say which names it will have in the serialized form.
 * As a consequence, naming strategies are not friendly to refactorings. Programmer renaming `myId` to `userId` may forget
 * to rename `my_id`, and vice versa. Generally, any tools one can imagine work poorly with global naming strategies:
 * Find Usages/Rename in IDE, full-text search by grep, etc. For them, the original name and the transformed are two different things;
 * changing one without the other may introduce bugs in many unexpected ways.
 * The lack of a single place of definition, the inability to use automated tools, and more error-prone code lead
 * to greater maintenance efforts for code with global naming strategies.
 * However, there are cases where usage of naming strategies is inevitable, such as interop with an existing API or migrating a large codebase.
 * Therefore, one should carefully weigh the pros and cons before considering adding global naming strategies to an application.
 *
 * @note annotations
 *   kotlinx.serialization.ExperimentalSerializationApi
*/
__attribute__((swift_name("Kotlinx_serialization_jsonJsonNamingStrategy")))
@protocol Zkbrain_parserKotlinx_serialization_jsonJsonNamingStrategy
@required

/**
 * Accepts an original [serialName] (defined by property name in the class or [SerialName] annotation) and returns
 * a transformed serial name which should be used for serialization and deserialization.
 *
 * Besides string manipulation operations, it is also possible to implement transformations that depend on the [descriptor]
 * and its element (defined by [elementIndex]) currently being serialized.
 * It is guaranteed that `descriptor.getElementName(elementIndex) == serialName`.
 * For example, one can choose different transformations depending on [SerialInfo]
 * annotations (see [SerialDescriptor.getElementAnnotations]) or element optionality (see [SerialDescriptor.isElementOptional]).
 *
 * Note that invocations of this function are cached for performance reasons.
 * Caching strategy is an implementation detail and should not be assumed as a part of the public API contract, as it may be changed in future releases.
 * Therefore, it is essential for this function to be pure: it should not have any side effects, and it should
 * return the same String for a given [descriptor], [elementIndex], and [serialName], regardless of the number of invocations.
 */
- (NSString *)serialNameForJsonDescriptor:(id<Zkbrain_parserKotlinx_serialization_coreSerialDescriptor>)descriptor elementIndex:(int32_t)elementIndex serialName:(NSString *)serialName __attribute__((swift_name("serialNameForJson(descriptor:elementIndex:serialName:)")));
@end

__attribute__((swift_name("Korlibs_stringCharsetProvider")))
@protocol Zkbrain_parserKorlibs_stringCharsetProvider
@required
- (Zkbrain_parserKorlibs_stringCharset * _Nullable)invokeNormalizedName:(NSString *)normalizedName name:(NSString *)name __attribute__((swift_name("invoke(normalizedName:name:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinCharArray")))
@interface Zkbrain_parserKotlinCharArray : Zkbrain_parserBase
@property (readonly) int32_t size __attribute__((swift_name("size")));
+ (instancetype)arrayWithSize:(int32_t)size __attribute__((swift_name("init(size:)")));
+ (instancetype)arrayWithSize:(int32_t)size init:(id (^)(Zkbrain_parserInt *))init __attribute__((swift_name("init(size:init:)")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (unichar)getIndex:(int32_t)index __attribute__((swift_name("get(index:)")));
- (Zkbrain_parserKotlinCharIterator *)iterator __attribute__((swift_name("iterator()")));
- (void)setIndex:(int32_t)index value:(unichar)value __attribute__((swift_name("set(index:value:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("KotlinIntArray")))
@interface Zkbrain_parserKotlinIntArray : Zkbrain_parserBase
@property (readonly) int32_t size __attribute__((swift_name("size")));
+ (instancetype)arrayWithSize:(int32_t)size __attribute__((swift_name("init(size:)")));
+ (instancetype)arrayWithSize:(int32_t)size init:(Zkbrain_parserInt *(^)(Zkbrain_parserInt *))init __attribute__((swift_name("init(size:init:)")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
- (int32_t)getIndex:(int32_t)index __attribute__((swift_name("get(index:)")));
- (Zkbrain_parserKotlinIntIterator *)iterator __attribute__((swift_name("iterator()")));
- (void)setIndex:(int32_t)index value:(int32_t)value __attribute__((swift_name("set(index:value:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OkioTimeout.Companion")))
@interface Zkbrain_parserOkioTimeoutCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserOkioTimeoutCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) Zkbrain_parserOkioTimeout *NONE __attribute__((swift_name("NONE")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OkioBuffer.UnsafeCursor")))
@interface Zkbrain_parserOkioBufferUnsafeCursor : Zkbrain_parserBase <Zkbrain_parserOkioCloseable>
@property Zkbrain_parserOkioBuffer * _Nullable buffer __attribute__((swift_name("buffer")));
@property Zkbrain_parserKotlinByteArray * _Nullable data __attribute__((swift_name("data")));
@property int32_t end __attribute__((swift_name("end")));
@property int64_t offset __attribute__((swift_name("offset")));
@property BOOL readWrite __attribute__((swift_name("readWrite")));
@property int32_t start __attribute__((swift_name("start")));
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));

/**
 * @note This method converts instances of IOException to errors.
 * Other uncaught Kotlin exceptions are fatal.
*/
- (BOOL)closeAndReturnError:(NSError * _Nullable * _Nullable)error __attribute__((swift_name("close()")));
- (int64_t)expandBufferMinByteCount:(int32_t)minByteCount __attribute__((swift_name("expandBuffer(minByteCount:)")));
- (int32_t)next __attribute__((swift_name("next()")));
- (int64_t)resizeBufferNewSize:(int64_t)newSize __attribute__((swift_name("resizeBuffer(newSize:)")));
- (int32_t)seekOffset:(int64_t)offset __attribute__((swift_name("seek(offset:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OkioByteString.Companion")))
@interface Zkbrain_parserOkioByteStringCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserOkioByteStringCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) Zkbrain_parserOkioByteString *EMPTY __attribute__((swift_name("EMPTY")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
- (Zkbrain_parserOkioByteString * _Nullable)decodeBase64:(NSString *)receiver __attribute__((swift_name("decodeBase64(_:)")));
- (Zkbrain_parserOkioByteString *)decodeHex:(NSString *)receiver __attribute__((swift_name("decodeHex(_:)")));
- (Zkbrain_parserOkioByteString *)encodeUtf8:(NSString *)receiver __attribute__((swift_name("encodeUtf8(_:)")));
- (Zkbrain_parserOkioByteString *)ofData:(Zkbrain_parserKotlinByteArray *)data __attribute__((swift_name("of(data:)")));
- (Zkbrain_parserOkioByteString *)toByteString:(NSData *)receiver __attribute__((swift_name("toByteString(_:)")));
- (Zkbrain_parserOkioByteString *)toByteString:(Zkbrain_parserKotlinByteArray *)receiver offset:(int32_t)offset byteCount:(int32_t)byteCount __attribute__((swift_name("toByteString(_:offset:byteCount:)")));
@end

__attribute__((objc_subclassing_restricted))
__attribute__((swift_name("OkioLock.Companion")))
@interface Zkbrain_parserOkioLockCompanion : Zkbrain_parserBase
@property (class, readonly, getter=shared) Zkbrain_parserOkioLockCompanion *shared __attribute__((swift_name("shared")));
@property (readonly) Zkbrain_parserOkioLock *instance __attribute__((swift_name("instance")));
+ (instancetype)alloc __attribute__((unavailable));
+ (instancetype)allocWithZone:(struct _NSZone *)zone __attribute__((unavailable));
+ (instancetype)companion __attribute__((swift_name("init()")));
@end

__attribute__((swift_name("KotlinCharIterator")))
@interface Zkbrain_parserKotlinCharIterator : Zkbrain_parserBase <Zkbrain_parserKotlinIterator>
- (instancetype)init __attribute__((swift_name("init()"))) __attribute__((objc_designated_initializer));
+ (instancetype)new __attribute__((availability(swift, unavailable, message="use object initializers instead")));
- (id)next __attribute__((swift_name("next()")));
- (unichar)nextChar __attribute__((swift_name("nextChar()")));
@end

#pragma pop_macro("_Nullable_result")
#pragma clang diagnostic pop
NS_ASSUME_NONNULL_END
