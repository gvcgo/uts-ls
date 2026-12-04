import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A structure that defines the types of attestations a developer can request.
 */
export class ASAuthorizationPublicKeyCredentialAttestationKind{
    /**
     * Creates the object with an attestation type.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates the object with an attestation type.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An attestation kind of none.
     */
    static none: AuthenticationServices.ASAuthorizationPublicKeyCredentialAttestationKind
    /**
     * An attestation kind of direct.
     */
    static direct: AuthenticationServices.ASAuthorizationPublicKeyCredentialAttestationKind
    /**
     * An attestation kind of indirect.
     */
    static indirect: AuthenticationServices.ASAuthorizationPublicKeyCredentialAttestationKind
    /**
     * An attestation kind of enterprise.
     */
    static enterprise: AuthenticationServices.ASAuthorizationPublicKeyCredentialAttestationKind
}