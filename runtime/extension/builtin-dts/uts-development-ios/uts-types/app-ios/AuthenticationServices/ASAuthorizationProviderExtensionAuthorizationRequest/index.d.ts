import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Foundation from 'Foundation';

/**
 * An authorization request that your provider extension handles.
 */
export class ASAuthorizationProviderExtensionAuthorizationRequest extends ObjectiveC.NSObject{
    /**
     * Indicates the request wasn’t handled.
     */
    doNotHandle(): void;
    /**
     * Cancels the request, for example, because the user taps a cancel button.
     */
    cancel(): void;
    /**
     * Indicates the requested authorization failed.
     */
    complete(): void;
    /**
     * Indicates the requested authorization failed.
     * @paramLabel httpAuthorizationHeaders
     */
    complete(httpAuthorizationHeaders: ): void;
    /**
     * Indicates the requested authorization failed.
     * @paramLabel httpResponse
     * @paramLabel httpBody
     */
    complete(httpResponse: Foundation.HTTPURLResponse, httpBody: Foundation.Data): void;
    /**
     * Indicates the requested authorization failed.
     * @paramLabel authorizationResult
     */
    complete(authorizationResult: AuthenticationServices.ASAuthorizationProviderExtensionAuthorizationResult): void;
    /**
     * Indicates the requested authorization failed.
     * @paramLabel error
     */
    complete(error: Error): void;
    /**
     * Asks the authorization service to show the extension’s view controller to the user.
     * @paramLabel completion
     */
    presentAuthorizationViewController(completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Asks the authorization service to show the extension’s view controller to the user.
     */
    presentAuthorizationViewController(): void;
    /**
     * The complete URL of the request, including all components.
     */
    url: Foundation.URL
    /**
     * The operation for the extension to execute.
     */
    requestedOperation: AuthenticationServices.ASAuthorizationProviderAuthorizationOperation
    /**
     * The HTTP headers of the request.
     */
    httpHeaders: 
    /**
     * The HTTP body of the request.
     */
    httpBody: Foundation.Data
    /**
     * The realm to which the request applies.
     */
    realm: Swift.String
    /**
     * Extension data from the Mobile Device Management (MDM) configuration.
     */
    extensionData: 
    /**
     * The bundle ID of the app making the request.
     */
    callerBundleIdentifier: Swift.String
    /**
     * A collection of options associated with the request.
     */
    authorizationOptions: 
    /**
     * A Boolean value that indicates whether the app making the request is managed.
     */
    isCallerManaged: Swift.Bool
    /**
     * The team identifier of the app making the request.
     */
    callerTeamIdentifier: Swift.String
    /**
     * The localized display name of the app making the request.
     */
    localizedCallerDisplayName: Swift.String
    /**
     * Determines if user interface is available for the current request.
     */
    isUserInterfaceEnabled: Swift.Bool
    constructor();
}