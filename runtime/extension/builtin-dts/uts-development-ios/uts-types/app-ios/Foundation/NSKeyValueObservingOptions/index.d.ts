import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The values that can be returned in a change dictionary.
 */
export class NSKeyValueObservingOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Indicates that the change dictionary should provide the new attribute value, if applicable.
     */
    static new: Foundation.NSKeyValueObservingOptions
    /**
     * Indicates that the change dictionary should contain the old attribute value, if applicable.
     */
    static old: Foundation.NSKeyValueObservingOptions
    /**
     * If specified, a notification should be sent to the observer immediately, before the observer registration method even returns. 
     */
    static initial: Foundation.NSKeyValueObservingOptions
    /**
     * Whether separate notifications should be sent to the observer before and after each change, instead of a single notification after the change. 
     */
    static prior: Foundation.NSKeyValueObservingOptions
}