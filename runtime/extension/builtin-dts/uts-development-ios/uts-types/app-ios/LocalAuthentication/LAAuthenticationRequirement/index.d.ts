import * as ObjectiveC from 'ObjectiveC';
import * as LocalAuthentication from 'LocalAuthentication';

/**
 * A set of requirements that protect a right.
 */
export class LAAuthenticationRequirement extends ObjectiveC.NSObject{
    /**
     * The requirement that requires user authentication.
     */
    static default: LocalAuthentication.LAAuthenticationRequirement
    /**
     * The requirement that requires biometric authentication.
     */
    static biometry: LocalAuthentication.LAAuthenticationRequirement
    /**
     * The requirement that requires user authentication with the current set of biometrics.
     */
    static biometryCurrentSet: LocalAuthentication.LAAuthenticationRequirement
    /**
     * Creates a requirement that requires biometric authentication or a fallback requirement that you specify.
     * @paramLabel fallback
     */
    static biometry(fallback: LocalAuthentication.LABiometryFallbackRequirement): LAAuthenticationRequirement;
    constructor();
}