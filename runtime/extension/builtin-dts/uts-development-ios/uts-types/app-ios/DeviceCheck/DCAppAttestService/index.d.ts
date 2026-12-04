import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as DeviceCheck from 'DeviceCheck';

/**
 * A service that you use to validate the instance of your app running on a device.
 */
export class DCAppAttestService extends ObjectiveC.NSObject{
    /**
     * The shared App Attest service that you use to validate your app.
     */
    static shared: DeviceCheck.DCAppAttestService
    /**
     * A Boolean value that indicates whether a particular device provides the App Attest service.
     */
    isSupported: Swift.Bool
    /**
     * Creates a new cryptographic key for use with the App Attest service.
     * @paramLabel completionHandler
     */
    generateKey(completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * Creates a new cryptographic key for use with the App Attest service.
     */
    generateKey(): Swift.String;
    /**
     * Asks Apple to attest to the validity of a generated cryptographic key.
     * @paramLabel _
     * @paramLabel clientDataHash
     * @paramLabel completionHandler
     */
    attestKey(param1: Swift.String, clientDataHash: Foundation.Data, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Asks Apple to attest to the validity of a generated cryptographic key.
     * @paramLabel _
     * @paramLabel clientDataHash
     */
    attestKey(param1: Swift.String, clientDataHash: Foundation.Data): Foundation.Data;
    /**
     * Creates a block of data that demonstrates the legitimacy of an instance of your app running on a device.
     * @paramLabel _
     * @paramLabel clientDataHash
     * @paramLabel completionHandler
     */
    generateAssertion(param1: Swift.String, clientDataHash: Foundation.Data, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Creates a block of data that demonstrates the legitimacy of an instance of your app running on a device.
     * @paramLabel _
     * @paramLabel clientDataHash
     */
    generateAssertion(param1: Swift.String, clientDataHash: Foundation.Data): Foundation.Data;
    constructor();
}