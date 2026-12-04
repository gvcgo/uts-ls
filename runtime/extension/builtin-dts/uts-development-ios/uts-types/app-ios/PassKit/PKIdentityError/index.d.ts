export * from "./Code"

import * as Swift from 'Swift';
import * as PassKit from 'PassKit';
import * as Foundation from 'Foundation';

/**
 * A structure that represents an identity error.
 */
export class PKIdentityError{
    _nsError: Foundation.NSError
    /**
     * Creates an identity error with an error code and user information.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A static string representation of the error domain.
     */
    static errorDomain: Swift.String
    /**
     * An error that indicates an unknown error.
     */
    static unknown: PassKit.PKIdentityError.Code
    /**
     * An error that indicates the request originates from a device the framework doesn’t support.
     */
    static notSupported: PassKit.PKIdentityError.Code
    /**
     * An error that indicates the user cancels the presented sheet.
     */
    static cancelled: PassKit.PKIdentityError.Code
    /**
     * An error that indicates a network isn’t available.
     */
    static networkUnavailable: PassKit.PKIdentityError.Code
    /**
     * An error that indicates the elements aren’t supported.
     */
    static noElementsRequested: PassKit.PKIdentityError.Code
    /**
     * An error that indicates a request is already in progress.
     */
    static requestAlreadyInProgress: PassKit.PKIdentityError.Code
    /**
     * An error that indicates the number is too large or unsuitable.
     */
    static invalidNonce: PassKit.PKIdentityError.Code
    /**
     * An error that indicates an element the app requests isn’t valid.
     */
    static invalidElement: PassKit.PKIdentityError.Code
}