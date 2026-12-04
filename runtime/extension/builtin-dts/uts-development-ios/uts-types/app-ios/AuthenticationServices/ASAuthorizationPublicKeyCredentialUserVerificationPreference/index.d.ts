import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A structure that defines the relying party’s user verification preference.
 */
export class ASAuthorizationPublicKeyCredentialUserVerificationPreference{
    /**
     * Creates the object with a preference.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates the object with a preference.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The relying party prefers user verification.
     */
    static preferred: AuthenticationServices.ASAuthorizationPublicKeyCredentialUserVerificationPreference
    /**
     * The relying party requires user verification.
     */
    static required: AuthenticationServices.ASAuthorizationPublicKeyCredentialUserVerificationPreference
    /**
     * The relying party discourages user verification.
     */
    static discouraged: AuthenticationServices.ASAuthorizationPublicKeyCredentialUserVerificationPreference
}