import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * An object that performs a request to modify an account’s authentication properties.
 */
export class ASAccountAuthenticationModificationController extends ObjectiveC.NSObject{
    /**
     * An object that receives notifications about the request’s status.
     */
    delegate: AuthenticationServices.ASAccountAuthenticationModificationControllerDelegate
    /**
     * An object that provides a presentation context for the account modification request’s user interface.
     */
    presentationContextProvider: AuthenticationServices.ASAccountAuthenticationModificationControllerPresentationContextProviding
    /**
     * Performs a request to upgrade the authentication credentials for an account to a strong password, or to use Sign in with Apple.
     * @paramLabel _
     */
    perform(param1: AuthenticationServices.ASAccountAuthenticationModificationRequest): void;
    constructor();
}