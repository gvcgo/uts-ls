import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An abstract class used to transform values from one representation to another. 
 */
export class ValueTransformer extends ObjectiveC.NSObject{
    /**
     * Registers the provided value transformer with a given identifier.
     * @paramLabel _
     * @paramLabel forName
     */
    static setValueTransformer(param1: Foundation.ValueTransformer, forName: Foundation.NSValueTransformerName): void;
    /**
     * Returns the value transformer identified by a given identifier.
     * @paramLabel forName
     */
    constructor(forName: Foundation.NSValueTransformerName);
    /**
     * Returns an array of all the registered value transformers.
     */
    static valueTransformerNames(): Foundation.NSValueTransformerName[];
    /**
     * Returns the class of the value returned by the receiver for a forward transformation.
     */
    static transformedValueClass(): Swift.AnyObject.Type;
    /**
     * Returns a Boolean value that indicates whether the receiver can reverse a transformation.
     */
    static allowsReverseTransformation(): Swift.Bool;
    /**
     * Returns the result of transforming a given value. 
     * @paramLabel _
     */
    transformedValue(param1: any): any;
    /**
     * Returns the result of the reverse transformation of a given value. 
     * @paramLabel _
     */
    reverseTransformedValue(param1: any): any;
    /**
     * Returns the value transformer identified by a given identifier.
     */
    constructor();
}