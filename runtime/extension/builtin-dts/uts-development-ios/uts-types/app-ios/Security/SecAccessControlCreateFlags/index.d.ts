import * as Swift from 'Swift';
import * as Security from 'Security';

/**
 * Access control constants that dictate how a keychain item may be used.
 */
export class SecAccessControlCreateFlags{
    /**
     * Initialize an access control creation flags object.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Constraint to access an item with either biometry or passcode.
     */
    static userPresence: Security.SecAccessControlCreateFlags
    /**
     * Constraint to access an item with Touch ID for any enrolled fingers, or Face ID.
     */
    static biometryAny: Security.SecAccessControlCreateFlags
    /**
     * Constraint to access an item with Touch ID for any enrolled fingers.
     */
    static touchIDAny: Security.SecAccessControlCreateFlags
    /**
     * Constraint to access an item with Touch ID for currently enrolled fingers, or from Face ID with the currently enrolled user.
     */
    static biometryCurrentSet: Security.SecAccessControlCreateFlags
    /**
     * Constraint to access an item with Touch ID for currently enrolled fingers.
     */
    static touchIDCurrentSet: Security.SecAccessControlCreateFlags
    /**
     * Constraint to access an item with a passcode.
     */
    static devicePasscode: Security.SecAccessControlCreateFlags
    /**
     * Indicates that at least one constraint must be satisfied.
     */
    static or: Security.SecAccessControlCreateFlags
    /**
     * Indicates that all constraints must be satisfied.
     */
    static and: Security.SecAccessControlCreateFlags
    /**
     * Enable a private key to be used in signing a block of data or verifying a signed block.
     */
    static privateKeyUsage: Security.SecAccessControlCreateFlags
    /**
     * Option to use an application-provided password for data encryption key generation. 
     */
    static applicationPassword: Security.SecAccessControlCreateFlags
}