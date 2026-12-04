import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A structure that specifies the relying party’s preference for resident key storage.
 */
export class ASAuthorizationPublicKeyCredentialResidentKeyPreference{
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
     * The preference for the device not to store the resident key.
     */
    static discouraged: AuthenticationServices.ASAuthorizationPublicKeyCredentialResidentKeyPreference
    /**
     * The preference for the device to store the resident key.
     */
    static preferred: AuthenticationServices.ASAuthorizationPublicKeyCredentialResidentKeyPreference
    /**
     * The device must store the resident key.
     */
    static required: AuthenticationServices.ASAuthorizationPublicKeyCredentialResidentKeyPreference
}