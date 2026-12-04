import * as Swift from 'Swift';
import * as CFNetwork from 'CFNetwork';

/**
 * A structure containing user-defined data and callbacks for CFHost objects.
 */
export class CFHostClientContext{
    /**
     * Initializes an object that contains user-defined data and callbacks for a network host using the specified values.
     */
    constructor();
    /**
     * Initializes an object that contains user-defined data and callbacks for a network host using the specified values.
     * @paramLabel version
     * @paramLabel info
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     */
    constructor(version: Swift.Int, info: Swift.UnsafeMutableRawPointer, retain: (param0: (Swift.UnsafeRawPointer))=> Swift.UnsafeRawPointer, release: (param0: (Swift.UnsafeRawPointer))=> void, copyDescription: (param0: (Swift.UnsafeRawPointer))=> Swift.Unmanaged<CoreFoundation.CFString>);
}