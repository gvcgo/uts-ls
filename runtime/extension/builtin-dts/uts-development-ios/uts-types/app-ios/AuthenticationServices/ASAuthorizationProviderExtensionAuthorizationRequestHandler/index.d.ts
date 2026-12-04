import * as AuthenticationServices from 'AuthenticationServices';

/**
 * An interface through which a single sign-on (SSO) authentication provider extension handles authentication requests.
 */
export interface ASAuthorizationProviderExtensionAuthorizationRequestHandler<ASAuthorizationProviderExtensionAuthorizationRequestHandler> extends NSObjectProtocol{
    /**
     * Tells your request handler to authorize the given request.
     * @paramLabel with
     */
    beginAuthorization<ASAuthorizationProviderExtensionAuthorizationRequestHandler>(_with: AuthenticationServices.ASAuthorizationProviderExtensionAuthorizationRequest): void;
    /**
     * Tells your request handler to cancel the authorization of the given request.
     * @paramLabel with
     */
    cancelAuthorization<ASAuthorizationProviderExtensionAuthorizationRequestHandler>(_with: AuthenticationServices.ASAuthorizationProviderExtensionAuthorizationRequest): void;
}