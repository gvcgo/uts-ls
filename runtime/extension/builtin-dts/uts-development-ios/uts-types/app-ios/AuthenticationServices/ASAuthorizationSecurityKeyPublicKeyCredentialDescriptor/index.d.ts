export * from "./Transport"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * An object that holds public key credential transport information.
 */
export class ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor extends ObjectiveC.NSObject{
    /**
     * Creates the object with the credential ID and the array of transports.
     * @paramLabel credentialID
     * @paramLabel transports
     */
    constructor(credentialID: Foundation.Data, transports: AuthenticationServices.ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor.Transport[]);
    /**
     * The array of transport types.
     */
    transports: AuthenticationServices.ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor.Transport[]
}