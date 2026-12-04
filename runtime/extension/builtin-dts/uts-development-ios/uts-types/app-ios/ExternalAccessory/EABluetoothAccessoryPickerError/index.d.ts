export * from "./Code"

import * as Swift from 'Swift';
import * as ExternalAccessory from 'ExternalAccessory';
import * as Foundation from 'Foundation';

/**
 * Error codes returned by the Bluetooth accessory picker.
 */
export class EABluetoothAccessoryPickerError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static alreadyConnected: ExternalAccessory.EABluetoothAccessoryPickerError.Code
    static resultNotFound: ExternalAccessory.EABluetoothAccessoryPickerError.Code
    static resultCancelled: ExternalAccessory.EABluetoothAccessoryPickerError.Code
    static resultFailed: ExternalAccessory.EABluetoothAccessoryPickerError.Code
}