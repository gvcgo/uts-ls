export * from "./Code"

import * as Swift from 'Swift';
import * as PassKit from 'PassKit';
import * as Foundation from 'Foundation';

/**
 * Errors that the PassKit framework uses.
 */
export class PKPassKitError{
    _nsError: Foundation.NSError
    /**
     * Creates a pass error object of the specified type with the specified user information.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static unknownError: PassKit.PKPassKitError.Code
    static invalidDataError: PassKit.PKPassKitError.Code
    static unsupportedVersionError: PassKit.PKPassKitError.Code
    static invalidSignature: PassKit.PKPassKitError.Code
    static notEntitledError: PassKit.PKPassKitError.Code
}