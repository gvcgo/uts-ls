import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The host app context from which an app extension is invoked.
 */
export class NSExtensionContext extends ObjectiveC.NSObject{
    /**
     * The list of input 
 objects associated with the context.
     */
    inputItems: any[]
    /**
     * Tells the host app to complete the app extension request with the specified broadcast information.
     * @paramLabel returningItems
     * @paramLabel completionHandler
     */
    completeRequest(returningItems: any[], completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Tells the host app to cancel the app extension request, with a supplied error.
     * @paramLabel withError
     */
    cancelRequest(withError: Error): void;
    /**
     * Asks the system to open a URL on behalf of the currently running app extension.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    open(param1: Foundation.URL, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Asks the system to open a URL on behalf of the currently running app extension.
     * @paramLabel _
     */
    open(param1: Foundation.URL): Swift.Bool;
    constructor();
}