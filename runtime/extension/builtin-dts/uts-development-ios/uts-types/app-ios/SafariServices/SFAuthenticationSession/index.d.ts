import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SafariServices from 'SafariServices';

/**
 * A class that manages sharing a one-time login between Safari and an app, which can also provide automatic login for associated apps.
 */
export class SFAuthenticationSession extends ObjectiveC.NSObject{
    /**
     * Initializes the SFAuthenticationSession in an application.
     * @paramLabel url
     * @paramLabel callbackURLScheme
     * @paramLabel completionHandler
     */
    constructor(url: Foundation.URL, callbackURLScheme: Swift.String, completionHandler: (param0: [Foundation.URL, Error])=> void);
    /**
     * Starts the session after initializing an instance of SFAuthenticationSession. This will trigger the consent dialog. 
     */
    start(): Swift.Bool;
    /**
     * Cancels the currently running session when the consent dialog is up or when the webpage is up. This is how applications stop the login process.
     */
    cancel(): void;
}