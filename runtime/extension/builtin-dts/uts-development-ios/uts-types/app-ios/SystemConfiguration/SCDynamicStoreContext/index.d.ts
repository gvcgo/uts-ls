import * as Swift from 'Swift';
import * as SystemConfiguration from 'SystemConfiguration';

/**
 * Structure containing user-specified data and callbacks for a dynamic store session.
 */
export class SCDynamicStoreContext{
    /**
     * Creates a dynamic store context with the specified values.
     */
    constructor();
    /**
     * Creates a dynamic store context with the specified values.
     * @paramLabel version
     * @paramLabel info
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     */
    constructor(version: Swift.Int, info: Swift.UnsafeMutableRawPointer, retain: (param0: (Swift.UnsafeRawPointer))=> Swift.UnsafeRawPointer, release: (param0: (Swift.UnsafeRawPointer))=> void, copyDescription: (param0: (Swift.UnsafeRawPointer))=> Swift.Unmanaged<CoreFoundation.CFString>);
}