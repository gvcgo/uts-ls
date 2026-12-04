export * from "./RequestOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A controller that manages authorization requests created by a provider.
 */
export class ASAuthorizationController extends ObjectiveC.NSObject{
    /**
     * The authorization requests that the controller manages.
     */
    authorizationRequests: AuthenticationServices.ASAuthorizationRequest[]
    /**
     * A delegate that the authorization controller informs about the success or failure of an authorization attempt.
     */
    delegate: AuthenticationServices.ASAuthorizationControllerDelegate
    /**
     * A delegate that provides a display context in which the system can present an authorization interface to the user.
     */
    presentationContextProvider: AuthenticationServices.ASAuthorizationControllerPresentationContextProviding
    /**
     * Creates a controller from a collection of authorization requests.
     * @paramLabel authorizationRequests
     */
    constructor(authorizationRequests: AuthenticationServices.ASAuthorizationRequest[]);
    /**
     * Starts the specified authorization flows during controller initialization.
     */
    performRequests(): void;
    performAutoFillAssistedRequests(): void;
    /**
     * Starts the specified authorization flows during controller initialization.
     * @paramLabel options
     */
    performRequests(options: AuthenticationServices.ASAuthorizationController.RequestOptions): void;
    cancel(): void;
}