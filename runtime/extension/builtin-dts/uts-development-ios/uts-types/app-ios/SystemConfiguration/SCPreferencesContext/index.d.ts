import * as Swift from 'Swift';
import * as SystemConfiguration from 'SystemConfiguration';

/**
 * A structure containing user-specified data and callbacks for accessing system configuration preferences.
 */
export class SCPreferencesContext{
    /**
     * Creates a preferences context with the specified raw values.
     */
    constructor();
    /**
     * Creates a preferences context with the specified raw values.
     * @paramLabel version
     * @paramLabel info
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     */
    constructor(version: Swift.Int, info: Swift.UnsafeMutableRawPointer, retain: (param0: (Swift.UnsafeRawPointer))=> Swift.UnsafeRawPointer, release: (param0: (Swift.UnsafeRawPointer))=> void, copyDescription: (param0: (Swift.UnsafeRawPointer))=> Swift.Unmanaged<CoreFoundation.CFString>);
}