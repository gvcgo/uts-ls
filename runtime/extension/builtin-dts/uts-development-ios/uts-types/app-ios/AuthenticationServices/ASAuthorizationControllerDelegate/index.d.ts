import * as AuthenticationServices from 'AuthenticationServices';

/**
 * An interface for providing information about the outcome of an authorization request.
 */
export interface ASAuthorizationControllerDelegate<ASAuthorizationControllerDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate when authorization completes, and specifies the custom method the user selected.
     * @paramLabel controller
     * @paramLabel didCompleteWithAuthorization
     */
    authorizationController<ASAuthorizationControllerDelegate>(controller: AuthenticationServices.ASAuthorizationController, didCompleteWithAuthorization: AuthenticationServices.ASAuthorization): void;
    /**
     * Informs the delegate when authorization completes, and specifies the custom method the user selected.
     * @paramLabel controller
     * @paramLabel didCompleteWithError
     */
    authorizationController<ASAuthorizationControllerDelegate>(controller: AuthenticationServices.ASAuthorizationController, didCompleteWithError: Error): void;
}