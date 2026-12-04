export * from "./CFStreamErrorHTTPAuthentication"
export * from "./CFStreamErrorHTTP"
export * from "./CFNetworkErrors"
export * from "./CFNetServicesError"
export * from "./CFNetServiceRegisterFlags"
export * from "./CFNetServiceMonitorType"
export * from "./CFNetServiceMonitor"
export * from "./CFNetServiceClientContext"
export * from "./CFNetServiceBrowserFlags"
export * from "./CFNetServiceBrowser"
export * from "./CFNetService"
export * from "./CFNetDiagnosticStatusValues"
export * from "./CFNetDiagnostic"
export * from "./CFHostInfoType"
export * from "./CFHostClientContext"
export * from "./CFHost"
export * from "./CFHTTPMessage"
export * from "./CFHTTPAuthentication"

import * as CFNetwork from 'CFNetwork';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFFTPCreateParsedResourceListing(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UInt8>, param3: Swift.Int, param4: Swift.UnsafeMutablePointer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPAuthenticationAppliesToRequest(param1: CFNetwork.CFHTTPAuthentication, param2: CFNetwork.CFHTTPMessage): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFHTTPAuthenticationCopyDomains(param1: CFNetwork.CFHTTPAuthentication): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 */
export function CFHTTPAuthenticationCopyMethod(param1: CFNetwork.CFHTTPAuthentication): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 */
export function CFHTTPAuthenticationCopyRealm(param1: CFNetwork.CFHTTPAuthentication): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPAuthenticationCreateFromResponse(param1: CoreFoundation.CFAllocator, param2: CFNetwork.CFHTTPMessage): Swift.Unmanaged<CFNetwork.CFHTTPAuthentication>;
export function CFHTTPAuthenticationGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPAuthenticationIsValid(param1: CFNetwork.CFHTTPAuthentication, param2: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFHTTPAuthenticationRequiresAccountDomain(param1: CFNetwork.CFHTTPAuthentication): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFHTTPAuthenticationRequiresOrderedRequests(param1: CFNetwork.CFHTTPAuthentication): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFHTTPAuthenticationRequiresUserNameAndPassword(param1: CFNetwork.CFHTTPAuthentication): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageAddAuthentication(param1: CFNetwork.CFHTTPMessage, param2: CFNetwork.CFHTTPMessage, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString, param5: CoreFoundation.CFString, param6: Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageAppendBytes(param1: CFNetwork.CFHTTPMessage, param2: Swift.UnsafePointer<Swift.UInt8>, param3: Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageApplyCredentialDictionary(param1: CFNetwork.CFHTTPMessage, param2: CFNetwork.CFHTTPAuthentication, param3: CoreFoundation.CFDictionary, param4: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageApplyCredentials(param1: CFNetwork.CFHTTPMessage, param2: CFNetwork.CFHTTPAuthentication, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString, param5: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFHTTPMessageCopyAllHeaderFields(param1: CFNetwork.CFHTTPMessage): Swift.Unmanaged<CoreFoundation.CFDictionary>;
/**
 * @paramLabel _
 */
export function CFHTTPMessageCopyBody(param1: CFNetwork.CFHTTPMessage): Swift.Unmanaged<CoreFoundation.CFData>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageCopyHeaderFieldValue(param1: CFNetwork.CFHTTPMessage, param2: CoreFoundation.CFString): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 */
export function CFHTTPMessageCopyRequestMethod(param1: CFNetwork.CFHTTPMessage): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 */
export function CFHTTPMessageCopyRequestURL(param1: CFNetwork.CFHTTPMessage): Swift.Unmanaged<CoreFoundation.CFURL>;
/**
 * @paramLabel _
 */
export function CFHTTPMessageCopyResponseStatusLine(param1: CFNetwork.CFHTTPMessage): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 */
export function CFHTTPMessageCopySerializedMessage(param1: CFNetwork.CFHTTPMessage): Swift.Unmanaged<CoreFoundation.CFData>;
/**
 * @paramLabel _
 */
export function CFHTTPMessageCopyVersion(param1: CFNetwork.CFHTTPMessage): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageCreateCopy(param1: CoreFoundation.CFAllocator, param2: CFNetwork.CFHTTPMessage): Swift.Unmanaged<CFNetwork.CFHTTPMessage>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageCreateEmpty(param1: CoreFoundation.CFAllocator, param2: Swift.Bool): Swift.Unmanaged<CFNetwork.CFHTTPMessage>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageCreateRequest(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFURL, param4: CoreFoundation.CFString): Swift.Unmanaged<CFNetwork.CFHTTPMessage>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageCreateResponse(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString): Swift.Unmanaged<CFNetwork.CFHTTPMessage>;
/**
 * @paramLabel _
 */
export function CFHTTPMessageGetResponseStatusCode(param1: CFNetwork.CFHTTPMessage): Swift.Int;
export function CFHTTPMessageGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFHTTPMessageIsHeaderComplete(param1: CFNetwork.CFHTTPMessage): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFHTTPMessageIsRequest(param1: CFNetwork.CFHTTPMessage): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageSetBody(param1: CFNetwork.CFHTTPMessage, param2: CoreFoundation.CFData): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHTTPMessageSetHeaderFieldValue(param1: CFNetwork.CFHTTPMessage, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostCancelInfoResolution(param1: CFNetwork.CFHost, param2: CFNetwork.CFHostInfoType): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostCreateCopy(param1: CoreFoundation.CFAllocator, param2: CFNetwork.CFHost): Swift.Unmanaged<CFNetwork.CFHost>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostCreateWithAddress(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFData): Swift.Unmanaged<CFNetwork.CFHost>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostCreateWithName(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString): Swift.Unmanaged<CFNetwork.CFHost>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostGetAddressing(param1: CFNetwork.CFHost, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostGetNames(param1: CFNetwork.CFHost, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostGetReachability(param1: CFNetwork.CFHost, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Unmanaged<CoreFoundation.CFData>;
export function CFHostGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostScheduleWithRunLoop(param1: CFNetwork.CFHost, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostSetClient(param1: CFNetwork.CFHost, param2: (param0: [CFNetwork.CFHost, CFNetwork.CFHostInfoType, Swift.UnsafePointer<CoreFoundation.CFStreamError>, Swift.UnsafeMutableRawPointer])=> void, param3: Swift.UnsafeMutablePointer<CFNetwork.CFHostClientContext>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostStartInfoResolution(param1: CFNetwork.CFHost, param2: CFNetwork.CFHostInfoType, param3: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFHostUnscheduleFromRunLoop(param1: CFNetwork.CFHost, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetDiagnosticCopyNetworkStatusPassively(param1: CFNetwork.CFNetDiagnostic, param2: Swift.UnsafeMutablePointer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetDiagnosticCreateWithStreams(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFReadStream, param3: CoreFoundation.CFWriteStream): Swift.Unmanaged<CFNetwork.CFNetDiagnostic>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetDiagnosticCreateWithURL(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL): Swift.Unmanaged<CFNetwork.CFNetDiagnostic>;
/**
 * @paramLabel _
 */
export function CFNetDiagnosticDiagnoseProblemInteractively(param1: CFNetwork.CFNetDiagnostic): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetDiagnosticSetName(param1: CFNetwork.CFNetDiagnostic, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceBrowserCreate(param1: CoreFoundation.CFAllocator, param2: (param0: [CFNetwork.CFNetServiceBrowser, Swift.UInt, AnyObject, Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>, Swift.UnsafeMutableRawPointer])=> void, param3: Swift.UnsafeMutablePointer<CFNetwork.CFNetServiceClientContext>): Swift.Unmanaged<CFNetwork.CFNetServiceBrowser>;
export function CFNetServiceBrowserGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFNetServiceBrowserInvalidate(param1: CFNetwork.CFNetServiceBrowser): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceBrowserScheduleWithRunLoop(param1: CFNetwork.CFNetServiceBrowser, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceBrowserSearchForDomains(param1: CFNetwork.CFNetServiceBrowser, param2: Swift.Bool, param3: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceBrowserSearchForServices(param1: CFNetwork.CFNetServiceBrowser, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceBrowserStopSearch(param1: CFNetwork.CFNetServiceBrowser, param2: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceBrowserUnscheduleFromRunLoop(param1: CFNetwork.CFNetServiceBrowser, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 */
export function CFNetServiceCancel(param1: CFNetwork.CFNetService): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString, param5: Swift.Int32): Swift.Unmanaged<CFNetwork.CFNetService>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceCreateCopy(param1: CoreFoundation.CFAllocator, param2: CFNetwork.CFNetService): Swift.Unmanaged<CFNetwork.CFNetService>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceCreateDictionaryWithTXTData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFData): Swift.Unmanaged<CoreFoundation.CFDictionary>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceCreateTXTDataWithDictionary(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFDictionary): Swift.Unmanaged<CoreFoundation.CFData>;
/**
 * @paramLabel _
 */
export function CFNetServiceGetAddressing(param1: CFNetwork.CFNetService): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 */
export function CFNetServiceGetDomain(param1: CFNetwork.CFNetService): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 */
export function CFNetServiceGetName(param1: CFNetwork.CFNetService): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 */
export function CFNetServiceGetPortNumber(param1: CFNetwork.CFNetService): Swift.Int32;
/**
 * @paramLabel _
 */
export function CFNetServiceGetTXTData(param1: CFNetwork.CFNetService): Swift.Unmanaged<CoreFoundation.CFData>;
/**
 * @paramLabel _
 */
export function CFNetServiceGetTargetHost(param1: CFNetwork.CFNetService): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 */
export function CFNetServiceGetType(param1: CFNetwork.CFNetService): Swift.Unmanaged<CoreFoundation.CFString>;
export function CFNetServiceGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceMonitorCreate(param1: CoreFoundation.CFAllocator, param2: CFNetwork.CFNetService, param3: (param0: [CFNetwork.CFNetServiceMonitor, CFNetwork.CFNetService, CFNetwork.CFNetServiceMonitorType, CoreFoundation.CFData, Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>, Swift.UnsafeMutableRawPointer])=> void, param4: Swift.UnsafeMutablePointer<CFNetwork.CFNetServiceClientContext>): Swift.Unmanaged<CFNetwork.CFNetServiceMonitor>;
export function CFNetServiceMonitorGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFNetServiceMonitorInvalidate(param1: CFNetwork.CFNetServiceMonitor): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceMonitorScheduleWithRunLoop(param1: CFNetwork.CFNetServiceMonitor, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceMonitorStart(param1: CFNetwork.CFNetServiceMonitor, param2: CFNetwork.CFNetServiceMonitorType, param3: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceMonitorStop(param1: CFNetwork.CFNetServiceMonitor, param2: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceMonitorUnscheduleFromRunLoop(param1: CFNetwork.CFNetServiceMonitor, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceRegisterWithOptions(param1: CFNetwork.CFNetService, param2: Swift.UInt, param3: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceResolveWithTimeout(param1: CFNetwork.CFNetService, param2: Swift.Double, param3: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceScheduleWithRunLoop(param1: CFNetwork.CFNetService, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceSetClient(param1: CFNetwork.CFNetService, param2: (param0: [CFNetwork.CFNetService, Swift.UnsafeMutablePointer<CoreFoundation.CFStreamError>, Swift.UnsafeMutableRawPointer])=> void, param3: Swift.UnsafeMutablePointer<CFNetwork.CFNetServiceClientContext>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceSetTXTData(param1: CFNetwork.CFNetService, param2: CoreFoundation.CFData): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetServiceUnscheduleFromRunLoop(param1: CFNetwork.CFNetService, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetworkCopyProxiesForAutoConfigurationScript(param1: CoreFoundation.CFString, param2: CoreFoundation.CFURL, param3: Swift.UnsafeMutablePointer): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetworkCopyProxiesForURL(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFDictionary): Swift.Unmanaged<CoreFoundation.CFArray>;
export function CFNetworkCopySystemProxySettings(): Swift.Unmanaged<CoreFoundation.CFDictionary>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetworkExecuteProxyAutoConfigurationScript(param1: CoreFoundation.CFString, param2: CoreFoundation.CFURL, param3: (param0: [Swift.UnsafeMutableRawPointer, CoreFoundation.CFArray, CoreFoundation.CFError])=> void, param4: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamClientContext>): Swift.Unmanaged<CoreFoundation.CFRunLoopSource>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNetworkExecuteProxyAutoConfigurationURL(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFURL, param3: (param0: [Swift.UnsafeMutableRawPointer, CoreFoundation.CFArray, CoreFoundation.CFError])=> void, param4: Swift.UnsafeMutablePointer<CoreFoundation.CFStreamClientContext>): Swift.Unmanaged<CoreFoundation.CFRunLoopSource>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamCreateForHTTPRequest(param1: CoreFoundation.CFAllocator, param2: CFNetwork.CFHTTPMessage): Swift.Unmanaged<CoreFoundation.CFReadStream>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamCreateForStreamedHTTPRequest(param1: CoreFoundation.CFAllocator, param2: CFNetwork.CFHTTPMessage, param3: CoreFoundation.CFReadStream): Swift.Unmanaged<CoreFoundation.CFReadStream>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamCreateWithFTPURL(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL): Swift.Unmanaged<CoreFoundation.CFReadStream>;
/**
 * @paramLabel _
 */
export function CFSocketStreamSOCKSGetError(param1: Swift.UnsafePointer<CoreFoundation.CFStreamError>): Swift.Int32;
/**
 * @paramLabel _
 */
export function CFSocketStreamSOCKSGetErrorSubdomain(param1: Swift.UnsafePointer<CoreFoundation.CFStreamError>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStreamCreatePairWithSocketToCFHost(param1: CoreFoundation.CFAllocator, param2: CFNetwork.CFHost, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer, param5: Swift.UnsafeMutablePointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStreamCreatePairWithSocketToNetService(param1: CoreFoundation.CFAllocator, param2: CFNetwork.CFNetService, param3: Swift.UnsafeMutablePointer, param4: Swift.UnsafeMutablePointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamCreateWithFTPURL(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL): Swift.Unmanaged<CoreFoundation.CFWriteStream>;
export var kCFDNSServiceFailureKey: CoreFoundation.CFString
export var kCFErrorDomainCFNetwork: CoreFoundation.CFString
export var kCFErrorDomainWinSock: CoreFoundation.CFString
export var kCFFTPResourceGroup: CoreFoundation.CFString
export var kCFFTPResourceLink: CoreFoundation.CFString
export var kCFFTPResourceModDate: CoreFoundation.CFString
export var kCFFTPResourceMode: CoreFoundation.CFString
export var kCFFTPResourceName: CoreFoundation.CFString
export var kCFFTPResourceOwner: CoreFoundation.CFString
export var kCFFTPResourceSize: CoreFoundation.CFString
export var kCFFTPResourceType: CoreFoundation.CFString
export var kCFFTPStatusCodeKey: CoreFoundation.CFString
export var kCFGetAddrInfoFailureKey: CoreFoundation.CFString
export var kCFHTTPAuthenticationAccountDomain: CoreFoundation.CFString
export var kCFHTTPAuthenticationPassword: CoreFoundation.CFString
export var kCFHTTPAuthenticationSchemeBasic: CoreFoundation.CFString
export var kCFHTTPAuthenticationSchemeDigest: CoreFoundation.CFString
export var kCFHTTPAuthenticationSchemeKerberos: CoreFoundation.CFString
export var kCFHTTPAuthenticationSchemeNTLM: CoreFoundation.CFString
export var kCFHTTPAuthenticationSchemeNegotiate: CoreFoundation.CFString
export var kCFHTTPAuthenticationSchemeNegotiate2: CoreFoundation.CFString
export var kCFHTTPAuthenticationSchemeXMobileMeAuthToken: CoreFoundation.CFString
export var kCFHTTPAuthenticationUsername: CoreFoundation.CFString
export var kCFHTTPVersion1_0: CoreFoundation.CFString
export var kCFHTTPVersion1_1: CoreFoundation.CFString
export var kCFHTTPVersion2_0: CoreFoundation.CFString
export var kCFHTTPVersion3_0: CoreFoundation.CFString
export var kCFNetworkProxiesHTTPEnable: CoreFoundation.CFString
export var kCFNetworkProxiesHTTPPort: CoreFoundation.CFString
export var kCFNetworkProxiesHTTPProxy: CoreFoundation.CFString
export var kCFNetworkProxiesProxyAutoConfigEnable: CoreFoundation.CFString
export var kCFNetworkProxiesProxyAutoConfigJavaScript: CoreFoundation.CFString
export var kCFNetworkProxiesProxyAutoConfigURLString: CoreFoundation.CFString
export var kCFProxyAutoConfigurationHTTPResponseKey: CoreFoundation.CFString
export var kCFProxyAutoConfigurationJavaScriptKey: CoreFoundation.CFString
export var kCFProxyAutoConfigurationURLKey: CoreFoundation.CFString
export var kCFProxyHostNameKey: CoreFoundation.CFString
export var kCFProxyPasswordKey: CoreFoundation.CFString
export var kCFProxyPortNumberKey: CoreFoundation.CFString
export var kCFProxyTypeAutoConfigurationJavaScript: CoreFoundation.CFString
export var kCFProxyTypeAutoConfigurationURL: CoreFoundation.CFString
export var kCFProxyTypeFTP: CoreFoundation.CFString
export var kCFProxyTypeHTTP: CoreFoundation.CFString
export var kCFProxyTypeHTTPS: CoreFoundation.CFString
export var kCFProxyTypeKey: CoreFoundation.CFString
export var kCFProxyTypeNone: CoreFoundation.CFString
export var kCFProxyTypeSOCKS: CoreFoundation.CFString
export var kCFProxyUsernameKey: CoreFoundation.CFString
export var kCFSOCKSNegotiationMethodKey: CoreFoundation.CFString
export var kCFSOCKSStatusCodeKey: CoreFoundation.CFString
export var kCFSOCKSVersionKey: CoreFoundation.CFString
export var kCFStreamErrorDomainFTP: Swift.Int32
export var kCFStreamErrorDomainHTTP: Swift.Int32
export var kCFStreamErrorDomainMach: Swift.Int32
export var kCFStreamErrorDomainNetDB: Swift.Int32
export var kCFStreamErrorDomainNetServices: Swift.Int32
export var kCFStreamErrorDomainSystemConfiguration: Swift.Int32
export var kCFStreamErrorDomainWinSock: Swift.Int
export var kCFStreamErrorSOCKS4IdConflict: Swift.Int
export var kCFStreamErrorSOCKS4IdentdFailed: Swift.Int
export var kCFStreamErrorSOCKS4RequestFailed: Swift.Int
export var kCFStreamErrorSOCKS4SubDomainResponse: Swift.Int
export var kCFStreamErrorSOCKS5BadResponseAddr: Swift.Int
export var kCFStreamErrorSOCKS5BadState: Swift.Int
export var kCFStreamErrorSOCKS5SubDomainMethod: Swift.Int
export var kCFStreamErrorSOCKS5SubDomainResponse: Swift.Int
export var kCFStreamErrorSOCKS5SubDomainUserPass: Swift.Int
export var kCFStreamErrorSOCKSSubDomainNone: Swift.Int
export var kCFStreamErrorSOCKSSubDomainVersionCode: Swift.Int
export var kCFStreamErrorSOCKSUnknownClientVersion: Swift.Int
export var kCFStreamNetworkServiceType: CoreFoundation.CFString
export var kCFStreamNetworkServiceTypeAVStreaming: CoreFoundation.CFString
export var kCFStreamNetworkServiceTypeBackground: CoreFoundation.CFString
export var kCFStreamNetworkServiceTypeCallSignaling: CoreFoundation.CFString
export var kCFStreamNetworkServiceTypeResponsiveAV: CoreFoundation.CFString
export var kCFStreamNetworkServiceTypeResponsiveData: CoreFoundation.CFString
export var kCFStreamNetworkServiceTypeVideo: CoreFoundation.CFString
export var kCFStreamNetworkServiceTypeVoIP: CoreFoundation.CFString
export var kCFStreamNetworkServiceTypeVoice: CoreFoundation.CFString
export var kCFStreamPropertyAllowConstrainedNetworkAccess: CoreFoundation.CFString
export var kCFStreamPropertyAllowExpensiveNetworkAccess: CoreFoundation.CFString
export var kCFStreamPropertyConnectionIsCellular: CoreFoundation.CFString
export var kCFStreamPropertyConnectionIsExpensive: CoreFoundation.CFString
export var kCFStreamPropertyFTPAttemptPersistentConnection: CoreFoundation.CFString
export var kCFStreamPropertyFTPFetchResourceInfo: CoreFoundation.CFString
export var kCFStreamPropertyFTPFileTransferOffset: CoreFoundation.CFString
export var kCFStreamPropertyFTPPassword: CoreFoundation.CFString
export var kCFStreamPropertyFTPProxy: CoreFoundation.CFString
export var kCFStreamPropertyFTPProxyHost: CoreFoundation.CFString
export var kCFStreamPropertyFTPProxyPassword: CoreFoundation.CFString
export var kCFStreamPropertyFTPProxyPort: CoreFoundation.CFString
export var kCFStreamPropertyFTPProxyUser: CoreFoundation.CFString
export var kCFStreamPropertyFTPResourceSize: CoreFoundation.CFString
export var kCFStreamPropertyFTPUsePassiveMode: CoreFoundation.CFString
export var kCFStreamPropertyFTPUserName: CoreFoundation.CFString
export var kCFStreamPropertyHTTPAttemptPersistentConnection: CoreFoundation.CFString
export var kCFStreamPropertyHTTPFinalRequest: CoreFoundation.CFString
export var kCFStreamPropertyHTTPFinalURL: CoreFoundation.CFString
export var kCFStreamPropertyHTTPProxy: CoreFoundation.CFString
export var kCFStreamPropertyHTTPProxyHost: CoreFoundation.CFString
export var kCFStreamPropertyHTTPProxyPort: CoreFoundation.CFString
export var kCFStreamPropertyHTTPRequestBytesWrittenCount: CoreFoundation.CFString
export var kCFStreamPropertyHTTPResponseHeader: CoreFoundation.CFString
export var kCFStreamPropertyHTTPSProxyHost: CoreFoundation.CFString
export var kCFStreamPropertyHTTPSProxyPort: CoreFoundation.CFString
export var kCFStreamPropertyHTTPShouldAutoredirect: CoreFoundation.CFString
export var kCFStreamPropertyNoCellular: CoreFoundation.CFString
export var kCFStreamPropertyProxyLocalBypass: CoreFoundation.CFString
export var kCFStreamPropertySSLContext: CoreFoundation.CFString
export var kCFStreamPropertySSLPeerTrust: CoreFoundation.CFString
export var kCFStreamPropertySSLSettings: CoreFoundation.CFString
export var kCFStreamPropertySocketExtendedBackgroundIdleMode: CoreFoundation.CFString
export var kCFStreamPropertySocketRemoteHost: CoreFoundation.CFString
export var kCFStreamPropertySocketRemoteNetService: CoreFoundation.CFString
export var kCFStreamSSLCertificates: CoreFoundation.CFString
export var kCFStreamSSLIsServer: CoreFoundation.CFString
export var kCFStreamSSLLevel: CoreFoundation.CFString
export var kCFStreamSSLPeerName: CoreFoundation.CFString
export var kCFStreamSSLValidatesCertificateChain: CoreFoundation.CFString
export var kCFURLErrorFailingURLErrorKey: CoreFoundation.CFString
export var kCFURLErrorFailingURLStringErrorKey: CoreFoundation.CFString
export var kSOCKS5NoAcceptableMethod: Swift.Int