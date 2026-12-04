import * as ObjectiveC from 'ObjectiveC';
import * as SafariServices from 'SafariServices';
import * as Swift from 'Swift';

/**
 * A class that your app uses to interact with a content blocker extension. 
 */
export class SFContentBlockerManager extends ObjectiveC.NSObject{
    /**
     * Tells Safari to reload the specified extension’s content-blocking rules.
     * @paramLabel withIdentifier
     * @paramLabel completionHandler
     */
    static reloadContentBlocker(withIdentifier: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Tells Safari to reload the specified extension’s content-blocking rules.
     * @paramLabel withIdentifier
     */
    static reloadContentBlocker(withIdentifier: Swift.String): void;
    /**
     * Determines the state of your content blocker.
     * @paramLabel withIdentifier
     * @paramLabel completionHandler
     */
    static getStateOfContentBlocker(withIdentifier: Swift.String, completionHandler: (param0: [SafariServices.SFContentBlockerState, Error])=> void): void;
    /**
     * @paramLabel withIdentifier
     */
    static stateOfContentBlocker(withIdentifier: Swift.String): SafariServices.SFContentBlockerState;
    constructor();
}