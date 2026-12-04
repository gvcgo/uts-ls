import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

/**
 * A summary of a numerical column.
 */
export class NumericSummary<Element>{
    /**
     * The number of non-missing elements in the column.
     */
    someCount: Swift.Int
    /**
     * The number of missing elements in the column.
     */
    noneCount: Swift.Int
    /**
     * The total number of elements in the column.
     */
    totalCount: Swift.Int
    /**
     * The midpoint value that’s above half of the non-missing elements’ values and below the other half’s values.
     */
    median: Element
    /**
     * The value that’s above 25% of the non-missing elements’ values.
     */
    firstQuartile: Element
    /**
     * The value that’s above 75% of the non-missing elements’ values.
     */
    thirdQuartile: Element
    /**
     * The arithmetic mean of a column’s values that excludes missing elements.
     */
    mean: Element
    /**
     * The standard deviation of a column’s values that excludes missing elements.
     */
    standardDeviation: Element
    /**
     * The smallest value, excluding missing elements.
     */
    min: Element
    /**
     * The largest value, excluding missing elements.
     */
    max: Element
    /**
     * Creates an empty numeric summary.
     */
    constructor<Element>();
    /**
     * Creates an empty numeric summary.
     * @paramLabel someCount
     * @paramLabel noneCount
     * @paramLabel mean
     * @paramLabel standardDeviation
     * @paramLabel min
     * @paramLabel max
     * @paramLabel median
     * @paramLabel firstQuartile
     * @paramLabel thirdQuartile
     */
    constructor<Element>(someCount: Swift.Int, noneCount: Swift.Int, mean: Element, standardDeviation: Element, min: Element, max: Element, median: Element, firstQuartile: Element, thirdQuartile: Element);
    /**
     * A text representation of the summary’s statistics suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<Element>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
}