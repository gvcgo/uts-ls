import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A mechanism for generating requests to perform keychain credential sharing.
 */
export class ASAuthorizationPasswordProvider extends ObjectiveC.NSObject{
    /**
     * Creates a new password authorization request.
     */
    createRequest(): AuthenticationServices.ASAuthorizationPasswordRequest;
    constructor();
}