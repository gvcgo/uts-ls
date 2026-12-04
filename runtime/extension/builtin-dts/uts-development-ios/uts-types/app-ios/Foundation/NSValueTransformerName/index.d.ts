import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Named value transformers defined by 
.
 */
export class NSValueTransformerName{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * This value transformer negates a boolean value, transforming 
 to 
 and 
 to 
.
     */
    static negateBooleanTransformerName: Foundation.NSValueTransformerName
    /**
     * This value transformer returns 
 if the value is 
. 
     */
    static isNilTransformerName: Foundation.NSValueTransformerName
    /**
     * This value transformer returns 
 if the value is non-
.
     */
    static isNotNilTransformerName: Foundation.NSValueTransformerName
    /**
     * The name of the value transformer that attempts to unarchive data from an object you provide.
     */
    static unarchiveFromDataTransformerName: Foundation.NSValueTransformerName
    /**
     * The name of the value transformer that attempts to unarchive data stored inside a keyed archive in an object you provide.
     */
    static keyedUnarchiveFromDataTransformerName: Foundation.NSValueTransformerName
    /**
     * The name of the value transformer that creates then returns an object by attempting to unarchive the data to a class that supports secure coding.
     */
    static secureUnarchiveFromDataTransformerName: Foundation.NSValueTransformerName
}