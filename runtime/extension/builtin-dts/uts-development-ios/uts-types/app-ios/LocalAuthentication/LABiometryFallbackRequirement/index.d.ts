import * as ObjectiveC from 'ObjectiveC';
import * as LocalAuthentication from 'LocalAuthentication';

/**
 * A set of requirements to fall back on if biometrics aren’t present.
 */
export class LABiometryFallbackRequirement extends ObjectiveC.NSObject{
    /**
     * The default biometric fallback requirement.
     */
    static default: LocalAuthentication.LABiometryFallbackRequirement
    /**
     * The fallback requirement that requires entering the device passcode.
     */
    static devicePasscode: LocalAuthentication.LABiometryFallbackRequirement
    constructor();
}