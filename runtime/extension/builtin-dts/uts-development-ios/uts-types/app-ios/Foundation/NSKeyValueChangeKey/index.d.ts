import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The keys that can appear in the change dictionary.
 */
export class NSKeyValueChangeKey{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An 
 object that contains a value corresponding to one of the 
 enums, indicating what sort of change has occurred.
     */
    static kindKey: Foundation.NSKeyValueChangeKey
    /**
     * If the value of the 
 entry is 
, and 
 was specified when the observer was registered, the value of this key is the new value for the attribute.
     */
    static newKey: Foundation.NSKeyValueChangeKey
    /**
     * If the value of the 
 entry is 
, and 
 was specified when the observer was registered, the value of this key is the value before the attribute was changed.
     */
    static oldKey: Foundation.NSKeyValueChangeKey
    /**
     * If the value of the 
 entry is 
, 
, or 
, the value of this key is an 
 object that contains the indexes of the inserted, removed, or replaced objects.
     */
    static indexesKey: Foundation.NSKeyValueChangeKey
    /**
     * If the 
 option was specified when the observer was registered this notification is sent prior to a change.
     */
    static notificationIsPriorKey: Foundation.NSKeyValueChangeKey
}