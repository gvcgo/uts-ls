import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Constants that specify the options to use when creating an ordered collection difference.
 */
export class NSOrderedCollectionDifferenceCalculationOptions{
    /**
     * Creates a set of difference calculation options.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option that indicates that the difference should omit references to the insertions.
     */
    static omitInsertedObjects: Foundation.NSOrderedCollectionDifferenceCalculationOptions
    /**
     * An option that indicates that the difference should omit references to the removals.
     */
    static omitRemovedObjects: Foundation.NSOrderedCollectionDifferenceCalculationOptions
    /**
     * An option that identifies insertions or removals as moves.
     */
    static inferMoves: Foundation.NSOrderedCollectionDifferenceCalculationOptions
}