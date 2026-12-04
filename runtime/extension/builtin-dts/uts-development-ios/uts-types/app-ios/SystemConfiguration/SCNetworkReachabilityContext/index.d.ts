import * as Swift from 'Swift';
import * as SystemConfiguration from 'SystemConfiguration';

/**
 * Structure containing user-specified data and callbacks used with 
.
 */
export class SCNetworkReachabilityContext{
    /**
     * Creates a network reachability context with the specified values.
     */
    constructor();
    /**
     * Creates a network reachability context with the specified values.
     * @paramLabel version
     * @paramLabel info
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     */
    constructor(version: Swift.Int, info: Swift.UnsafeMutableRawPointer, retain: (param0: (Swift.UnsafeRawPointer))=> Swift.UnsafeRawPointer, release: (param0: (Swift.UnsafeRawPointer))=> void, copyDescription: (param0: (Swift.UnsafeRawPointer))=> Swift.Unmanaged<CoreFoundation.CFString>);
}