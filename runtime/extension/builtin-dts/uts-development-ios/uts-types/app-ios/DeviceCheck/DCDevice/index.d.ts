import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as DeviceCheck from 'DeviceCheck';

/**
 * A representation of a device that provides a unique, authenticated token.
 */
export class DCDevice extends ObjectiveC.NSObject{
    /**
     * A representation of the device for which you want to query the two bits of data.
     */
    static current: DeviceCheck.DCDevice
    /**
     * A Boolean value that indicates whether the device supports the DeviceCheck API.
     */
    isSupported: Swift.Bool
    /**
     * Generates a token that identifies the current device.
     * @paramLabel completionHandler
     */
    generateToken(completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Generates a token that identifies the current device.
     */
    generateToken(): Foundation.Data;
    constructor();
}