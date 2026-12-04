export * from "./Code"

import * as Swift from 'Swift';
import * as LocalAuthentication from 'LocalAuthentication';
import * as Foundation from 'Foundation';

/**
 * Errors issued by the LocalAuthentication framework.
 */
export class LAError{
    _nsError: Foundation.NSError
    /**
     * Creates a Local Authentication error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain that the framework uses when issuing errors.
     */
    static errorDomain: Swift.String
    /**
     * The user failed to provide valid credentials.
     */
    static authenticationFailed: LocalAuthentication.LAError.Code
    /**
     * The user tapped the cancel button in the authentication dialog.
     */
    static userCancel: LocalAuthentication.LAError.Code
    /**
     * The user tapped the fallback button in the authentication dialog, but no fallback is available for the authentication policy.
     */
    static userFallback: LocalAuthentication.LAError.Code
    /**
     * The system canceled authentication.
     */
    static systemCancel: LocalAuthentication.LAError.Code
    /**
     * A passcode isn’t set on the device.
     */
    static passcodeNotSet: LocalAuthentication.LAError.Code
    /**
     * Touch ID is not available on the device.
     */
    static touchIDNotAvailable: LocalAuthentication.LAError.Code
    /**
     * The user has no enrolled Touch ID fingers.
     */
    static touchIDNotEnrolled: LocalAuthentication.LAError.Code
    /**
     * Touch ID is locked because there were too many failed attempts.
     */
    static touchIDLockout: LocalAuthentication.LAError.Code
    /**
     * The app canceled authentication.
     */
    static appCancel: LocalAuthentication.LAError.Code
    /**
     * The context was previously invalidated.
     */
    static invalidContext: LocalAuthentication.LAError.Code
    /**
     * Biometry is not available on the device.
     */
    static biometryNotAvailable: LocalAuthentication.LAError.Code
    /**
     * The user has no enrolled biometric identities.
     */
    static biometryNotEnrolled: LocalAuthentication.LAError.Code
    /**
     * Biometry is locked because there were too many failed attempts.
     */
    static biometryLockout: LocalAuthentication.LAError.Code
    /**
     * Displaying the required authentication user interface is forbidden.
     */
    static notInteractive: LocalAuthentication.LAError.Code
}