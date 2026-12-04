import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A structure that contains the elliptic curve identifier.
 */
export class ASCOSEEllipticCurveIdentifier{
    /**
     * Creates the elliptic curve identifier.
     * @paramLabel _
     */
    constructor(param1: Swift.Int);
    /**
     * Creates the elliptic curve identifier.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * The 256-bit elliptic curve identifier.
     */
    static P256: AuthenticationServices.ASCOSEEllipticCurveIdentifier
}