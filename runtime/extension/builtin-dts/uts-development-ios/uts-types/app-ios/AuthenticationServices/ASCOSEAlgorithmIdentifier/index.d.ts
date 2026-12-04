import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * An identifier for the algorithm that a credential’s key pair uses.
 */
export class ASCOSEAlgorithmIdentifier{
    /**
     * Creates the algorithm identifier.
     * @paramLabel _
     */
    constructor(param1: Swift.Int);
    /**
     * Creates the algorithm identifier.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * The ES256 algorithm.
     */
    static ES256: AuthenticationServices.ASCOSEAlgorithmIdentifier
}