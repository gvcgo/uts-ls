import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing a single name/value pair for an item in the query portion of a URL that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior.
 */
export class NSURLQueryItem extends ObjectiveC.NSObject{
    /**
     * Initializes a newly allocated query item with the specified name and value.
     * @paramLabel name
     * @paramLabel value
     */
    constructor(name: Swift.String, value: Swift.String);
    /**
     * The name of the query item.
     */
    name: Swift.String
    /**
     * The value for the query item.
     */
    value: Swift.String
    /**
     * Initializes a newly allocated query item with the specified name and value.
     */
    constructor();
}