import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * The result of an authorization request.
 */
export class ASAuthorizationProviderExtensionAuthorizationResult extends ObjectiveC.NSObject{
    /**
     * Initializes an authorization with a HTTP response and body.
     * @paramLabel httpAuthorizationHeaders
     */
    constructor(httpAuthorizationHeaders: );
    /**
     * Initializes an authorization with a HTTP response and body.
     * @paramLabel httpResponse
     * @paramLabel httpBody
     */
    constructor(httpResponse: Foundation.HTTPURLResponse, httpBody: Foundation.Data);
    /**
     * A dictionary of authorization HTTP headers.
     */
    httpAuthorizationHeaders: 
    /**
     * The HTTP response for authentications.
     */
    httpResponse: Foundation.HTTPURLResponse
    /**
     * The HTTP response body.
     */
    httpBody: Foundation.Data
    /**
     * Initializes an authorization with a HTTP response and body.
     */
    constructor();
}