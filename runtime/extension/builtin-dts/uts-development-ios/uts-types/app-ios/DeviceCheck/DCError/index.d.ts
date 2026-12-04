export * from "./Code"

import * as Swift from 'Swift';
import * as DeviceCheck from 'DeviceCheck';
import * as Foundation from 'Foundation';

/**
 * A type that indicates when DeviceCheck encounters an error.
 */
export class DCError{
    _nsError: Foundation.NSError
    /**
     * Creates an error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain for errors associated with DeviceCheck APIs.
     */
    static errorDomain: Swift.String
    /**
     * A failure has occurred, such as the failure to generate a token. 
     */
    static unknownSystemFailure: DeviceCheck.DCError.Code
    /**
     * DeviceCheck is not available on this device.
     */
    static featureUnsupported: DeviceCheck.DCError.Code
    /**
     * An error code that indicates when your app provides data that isn’t formatted correctly.
     */
    static invalidInput: DeviceCheck.DCError.Code
    /**
     * An error caused by a failed attempt to use the App Attest key.
     */
    static invalidKey: DeviceCheck.DCError.Code
    /**
     * An error that indicates a failed attempt to contact the App Attest service during an attestation.
     */
    static serverUnavailable: DeviceCheck.DCError.Code
}