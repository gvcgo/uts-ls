import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A session that an app uses to authenticate a user through a web service.
 */
export class ASWebAuthenticationSession extends ObjectiveC.NSObject{
    /**
     * Creates a web authentication session instance.
     * @paramLabel url
     * @paramLabel callbackURLScheme
     * @paramLabel completionHandler
     */
    constructor(url: Foundation.URL, callbackURLScheme: Swift.String, completionHandler: (param0: [Foundation.URL, Error])=> void);
    /**
     * A delegate that provides a display context in which the system can present an authentication session to the user.
     */
    presentationContextProvider: AuthenticationServices.ASWebAuthenticationPresentationContextProviding
    /**
     * A Boolean value that indicates whether the session should ask the browser for a private authentication session. 
     */
    prefersEphemeralWebBrowserSession: Swift.Bool
    /**
     * A Boolean indicating whether the session can begin.
     */
    canStart: Swift.Bool
    /**
     * Starts a web authentication session.
     */
    start(): Swift.Bool;
    /**
     * Cancels a web authentication session.
     */
    cancel(): void;
}