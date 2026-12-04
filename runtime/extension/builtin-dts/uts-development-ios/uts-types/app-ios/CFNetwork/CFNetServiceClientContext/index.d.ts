import * as Swift from 'Swift';
import * as CFNetwork from 'CFNetwork';

/**
 * A structure provided when a CFNetService is associated with a callback function or when a CFNetServiceBrowser is created.
 */
export class CFNetServiceClientContext{
    /**
     * Creates an object that contains user-defined data and callbacks for net service browsers using the specified values.
     */
    constructor();
    /**
     * Creates an object that contains user-defined data and callbacks for net service browsers using the specified values.
     * @paramLabel version
     * @paramLabel info
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     */
    constructor(version: Swift.Int, info: Swift.UnsafeMutableRawPointer, retain: (param0: (Swift.UnsafeRawPointer))=> Swift.UnsafeRawPointer, release: (param0: (Swift.UnsafeRawPointer))=> void, copyDescription: (param0: (Swift.UnsafeRawPointer))=> Swift.Unmanaged<CoreFoundation.CFString>);
}