export * from "./Result"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';

/**
 * An action that opens a URL.
 */
export class OpenURLAction{
    /**
     * Creates an action that opens a URL.
     * @paramLabel handler
     */
    constructor(handler: (param0: (Foundation.URL))=> SwiftUI.OpenURLAction.Result);
    /**
     * Asynchronously opens a URL, following system conventions.
     * @paramLabel _
     */
    callAsFunction(param1: Foundation.URL): void;
    /**
     * Asynchronously opens a URL, following system conventions.
     * @paramLabel _
     * @paramLabel completion
     */
    callAsFunction(param1: Foundation.URL, completion: (param0: (Swift.Bool))=> void): void;
}