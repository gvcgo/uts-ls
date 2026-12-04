export * from "./Code"

import * as Swift from 'Swift';
import * as ClassKit from 'ClassKit';
import * as Foundation from 'Foundation';

/**
 * Errors issued by ClassKit.
 */
export class CLSError{
    _nsError: Foundation.NSError
    /**
     * Creates a new ClassKit error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A domain for the error.
     */
    static errorDomain: Swift.String
    /**
     * No error.
     */
    static none: ClassKit.CLSError.Code
    /**
     * ClassKit isn’t available on this device.
     */
    static classKitUnavailable: ClassKit.CLSError.Code
    /**
     * An invalid argument was provided to the API.
     */
    static invalidArgument: ClassKit.CLSError.Code
    /**
     * An attempt to modify a read-only object failed.
     */
    static invalidModification: ClassKit.CLSError.Code
    /**
     * The app isn’t authorized to perform the requested operation.
     */
    static authorizationDenied: ClassKit.CLSError.Code
    /**
     * ClassKit isn’t accessible because the device is locked.
     */
    static databaseInaccessible: ClassKit.CLSError.Code
    /**
     * A limit has been exceeded.
     */
    static limits: ClassKit.CLSError.Code
    /**
     * An attempt to save a new object that already exists in the data store failed.
     */
    static invalidCreate: ClassKit.CLSError.Code
    /**
     * ClassKit failed to save an updated object in the data store.
     */
    static invalidUpdate: ClassKit.CLSError.Code
    /**
     * ClassKit encountered more than one error.
     */
    static partialFailure: ClassKit.CLSError.Code
    static invalidAccountCredentials: ClassKit.CLSError.Code
}