export * from "./MXUnitSignalBars"
export * from "./MXUnitAveragePixelLuminance"
export * from "./MXSignpostMetric"
export * from "./MXSignpostIntervalData"
export * from "./MXNetworkTransferMetric"
export * from "./MXMetricPayload"
export * from "./MXMetricManagerSubscriber"
export * from "./MXMetricManager"
export * from "./MXMetric"
export * from "./MXMetaData"
export * from "./MXMemoryMetric"
export * from "./MXLocationActivityMetric"
export * from "./MXLaunchTaskID"
export * from "./MXHistogramBucket"
export * from "./MXHistogram"
export * from "./MXHangDiagnostic"
export * from "./MXGPUMetric"
export * from "./MXForegroundExitData"
export * from "./MXError"
export * from "./MXDisplayMetric"
export * from "./MXDiskWriteExceptionDiagnostic"
export * from "./MXDiskIOMetric"
export * from "./MXDiagnosticPayload"
export * from "./MXDiagnostic"
export * from "./MXCrashDiagnostic"
export * from "./MXCellularConditionMetric"
export * from "./MXCallStackTree"
export * from "./MXCPUMetric"
export * from "./MXCPUExceptionDiagnostic"
export * from "./MXBackgroundExitData"
export * from "./MXAverage"
export * from "./MXAppRunTimeMetric"
export * from "./MXAppResponsivenessMetric"
export * from "./MXAppLaunchMetric"
export * from "./MXAppLaunchDiagnostic"
export * from "./MXAppExitMetric"
export * from "./MXAnimationMetric"

import * as os from 'os';
import * as Swift from 'Swift';

export var MXErrorDomain: Swift.String
export function _MXSignpostMetricsSnapshot(): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel dso
 * @paramLabel log
 * @paramLabel name
 * @paramLabel signpostID
 * @paramLabel _
 * @paramLabel _
 */
export function mxSignpost(param1: os.OSSignpostType, dso: Swift.UnsafeRawPointer, log: os.OSLog, name: Swift.StaticString, signpostID: os.OSSignpostID, param6: Swift.StaticString, param7: Swift.CVarArg[]): void;
/**
 * @paramLabel dso
 * @paramLabel log
 * @paramLabel name
 * @paramLabel signpostID
 * @paramLabel _
 * @paramLabel _
 */
export function mxSignpostAnimationIntervalBegin(dso: Swift.UnsafeRawPointer, log: os.OSLog, name: Swift.StaticString, signpostID: os.OSSignpostID, param5: Swift.StaticString, param6: Swift.CVarArg[]): void;
export var _METRICS_SIGNPOST_TYPE_TOKEN: Swift.String