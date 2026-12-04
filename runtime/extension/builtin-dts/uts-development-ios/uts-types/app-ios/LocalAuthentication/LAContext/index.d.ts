import * as ObjectiveC from 'ObjectiveC';
import * as Security from 'Security';
import * as Foundation from 'Foundation';
import * as LocalAuthentication from 'LocalAuthentication';
import * as Swift from 'Swift';

/**
 * A mechanism for evaluating authentication policies and access controls.
 */
export class LAContext extends ObjectiveC.NSObject{
    /**
     * Assesses whether authentication can proceed for a given policy.
     * @paramLabel _
     * @paramLabel error
     */
    canEvaluatePolicy(param1: LocalAuthentication.LAPolicy, error: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    /**
     * Evaluates the specified policy.
     * @paramLabel _
     * @paramLabel localizedReason
     * @paramLabel reply
     */
    evaluatePolicy(param1: LocalAuthentication.LAPolicy, localizedReason: Swift.String, reply: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Evaluates the specified policy.
     * @paramLabel _
     * @paramLabel localizedReason
     */
    evaluatePolicy(param1: LocalAuthentication.LAPolicy, localizedReason: Swift.String): Swift.Bool;
    /**
     * Invalidates the authentication context.
     */
    invalidate(): void;
    /**
     * Sets an application-provided credential to be used when evaluating authentication.
     * @paramLabel _
     * @paramLabel type
     */
    setCredential(param1: Foundation.Data, type: LocalAuthentication.LACredentialType): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the specified credential type is set.
     * @paramLabel _
     */
    isCredentialSet(param1: LocalAuthentication.LACredentialType): Swift.Bool;
    /**
     * Evaluates an access control for a given operation.
     * @paramLabel _
     * @paramLabel operation
     * @paramLabel localizedReason
     * @paramLabel reply
     */
    evaluateAccessControl(param1: Security.SecAccessControl, operation: LocalAuthentication.LAAccessControlOperation, localizedReason: Swift.String, reply: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Evaluates an access control for a given operation.
     * @paramLabel _
     * @paramLabel operation
     * @paramLabel localizedReason
     */
    evaluateAccessControl(param1: Security.SecAccessControl, operation: LocalAuthentication.LAAccessControlOperation, localizedReason: Swift.String): Swift.Bool;
    /**
     * The localized title for the fallback button in the dialog presented to the user during authentication.
     */
    localizedFallbackTitle: Swift.String
    /**
     * The number of biometric authentication failures after which the context falls back to another mechanism.
     */
    maxBiometryFailures: Foundation.NSNumber
    /**
     * The localized title for the cancel button in the dialog presented to the user during authentication.
     */
    localizedCancelTitle: Swift.String
    /**
     * The current state of the evaluated policy domain.
     */
    evaluatedPolicyDomainState: Foundation.Data
    /**
     * The duration for which Touch ID authentication reuse is allowable.
     */
    touchIDAuthenticationAllowableReuseDuration: Swift.Double
    /**
     * The localized explanation for authentication shown in the dialog presented to the user.
     */
    localizedReason: Swift.String
    /**
     * A Boolean value indicating whether authentication can be interactive.
     */
    interactionNotAllowed: Swift.Bool
    /**
     * The type of biometric authentication supported by the device.
     */
    biometryType: LocalAuthentication.LABiometryType
    constructor();
}