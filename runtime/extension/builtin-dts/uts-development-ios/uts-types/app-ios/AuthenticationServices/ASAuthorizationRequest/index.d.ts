import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A base class for different kinds of authorization requests.
 */
export class ASAuthorizationRequest extends ObjectiveC.NSObject{
    /**
     * The provider servicing the request.
     */
    provider: AuthenticationServices.ASAuthorizationProvider
}