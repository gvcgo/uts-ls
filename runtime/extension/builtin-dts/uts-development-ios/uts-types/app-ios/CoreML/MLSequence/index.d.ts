import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

/**
 * A machine learning collection type that stores a series of strings or integers.
 */
export class MLSequence extends ObjectiveC.NSObject{
    /**
     * The underlying type of the sequence’s elements.
     */
    type: CoreML.MLFeatureType
    /**
     * Creates an empty sequence of strings or integers.
     * @paramLabel empty
     */
    constructor(empty: CoreML.MLFeatureType);
    /**
     * Creates an empty sequence of strings or integers.
     * @paramLabel strings
     */
    constructor(strings: Swift.String[]);
    /**
     * An array of strings in the sequence.
     */
    stringValues: Swift.String[]
    /**
     * Creates an empty sequence of strings or integers.
     * @paramLabel int64s
     */
    constructor(int64s: Foundation.NSNumber[]);
    /**
     * An array of 64-bit integers in the sequence.
     */
    int64Values: Foundation.NSNumber[]
    /**
     * Creates an empty sequence of strings or integers.
     */
    constructor();
}