export * from "./SCPreferencesNotification"
export * from "./SCPreferencesContext"
export * from "./SCPreferences"
export * from "./SCNetworkSet"
export * from "./SCNetworkService"
export * from "./SCNetworkReachabilityFlags"
export * from "./SCNetworkReachabilityContext"
export * from "./SCNetworkReachability"
export * from "./SCNetworkProtocol"
export * from "./SCNetworkInterface"
export * from "./SCNetworkConnectionStatus"
export * from "./SCNetworkConnectionPPPStatus"
export * from "./SCNetworkConnectionContext"
export * from "./SCNetworkConnection"
export * from "./SCDynamicStoreContext"
export * from "./SCDynamicStore"
export * from "./SCBondStatus"

import * as Dispatch from 'Dispatch';
import * as SystemConfiguration from 'SystemConfiguration';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export function SCCopyLastError(): CoreFoundation.CFError;
export function SCError(): Swift.Int32;
/**
 * @paramLabel _
 */
export function SCErrorString(param1: Swift.Int32): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SCNetworkReachabilityCreateWithAddress(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Darwin.sockaddr>): SystemConfiguration.SCNetworkReachability;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNetworkReachabilityCreateWithAddressPair(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Darwin.sockaddr>, param3: Swift.UnsafePointer<Darwin.sockaddr>): SystemConfiguration.SCNetworkReachability;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SCNetworkReachabilityCreateWithName(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.Int8>): SystemConfiguration.SCNetworkReachability;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SCNetworkReachabilityGetFlags(param1: SystemConfiguration.SCNetworkReachability, param2: Swift.UnsafeMutablePointer<SystemConfiguration.SCNetworkReachabilityFlags>): Swift.Bool;
export function SCNetworkReachabilityGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNetworkReachabilityScheduleWithRunLoop(param1: SystemConfiguration.SCNetworkReachability, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNetworkReachabilitySetCallback(param1: SystemConfiguration.SCNetworkReachability, param2: (param0: [SystemConfiguration.SCNetworkReachability, SystemConfiguration.SCNetworkReachabilityFlags, Swift.UnsafeMutableRawPointer])=> void, param3: Swift.UnsafeMutablePointer<SystemConfiguration.SCNetworkReachabilityContext>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SCNetworkReachabilitySetDispatchQueue(param1: SystemConfiguration.SCNetworkReachability, param2: Dispatch.DispatchQueue): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNetworkReachabilityUnscheduleFromRunLoop(param1: SystemConfiguration.SCNetworkReachability, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString): Swift.Bool;
export var kCFErrorDomainSystemConfiguration: CoreFoundation.CFString
export var kSCBondStatusLinkInvalid: Swift.Int
export var kSCBondStatusNoPartner: Swift.Int
export var kSCBondStatusNotInActiveGroup: Swift.Int
export var kSCBondStatusOK: Swift.Int
export var kSCBondStatusUnknown: Swift.Int
export var kSCNetworkFlagsConnectionAutomatic: Swift.Int
export var kSCNetworkFlagsConnectionRequired: Swift.Int
export var kSCNetworkFlagsInterventionRequired: Swift.Int
export var kSCNetworkFlagsIsDirect: Swift.Int
export var kSCNetworkFlagsIsLocalAddress: Swift.Int
export var kSCNetworkFlagsReachable: Swift.Int
export var kSCNetworkFlagsTransientConnection: Swift.Int
export var kSCStatusAccessError: Swift.Int
export var kSCStatusFailed: Swift.Int
export var kSCStatusInvalidArgument: Swift.Int
export var kSCStatusKeyExists: Swift.Int
export var kSCStatusLocked: Swift.Int
export var kSCStatusMaxLink: Swift.Int
export var kSCStatusNeedLock: Swift.Int
export var kSCStatusNoConfigFile: Swift.Int
export var kSCStatusNoKey: Swift.Int
export var kSCStatusNoLink: Swift.Int
export var kSCStatusNoPrefsSession: Swift.Int
export var kSCStatusNoStoreServer: Swift.Int
export var kSCStatusNoStoreSession: Swift.Int
export var kSCStatusNotifierActive: Swift.Int
export var kSCStatusOK: Swift.Int
export var kSCStatusPrefsBusy: Swift.Int
export var kSCStatusReachabilityUnknown: Swift.Int
export var kSCStatusStale: Swift.Int
export var kSCNetworkConnectionBytesIn: Swift.String
export var kSCNetworkConnectionBytesOut: Swift.String
export var kSCNetworkConnectionErrorsIn: Swift.String
export var kSCNetworkConnectionErrorsOut: Swift.String
export var kSCNetworkConnectionPacketsIn: Swift.String
export var kSCNetworkConnectionPacketsOut: Swift.String
export var kSCNetworkConnectionSelectionOptionOnDemandHostName: Swift.String
export var kSCNetworkConnectionSelectionOptionOnDemandRetry: Swift.String