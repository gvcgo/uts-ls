import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

/**
 * A categorical summary of a collection’s elements.
 */
export class CategoricalSummary<Element>{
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
     * The number of elements with distinct values in a column that excludes missing elements.
     */
    uniqueCount: Swift.Int
    /**
     * The most common values in a column, ignoring missing elements.
     */
    mode: Element[]
    /**
     * Creates a categorical summary.
     */
    constructor<Element>();
    /**
     * Creates a categorical summary.
     * @paramLabel someCount
     * @paramLabel noneCount
     * @paramLabel uniqueCount
     * @paramLabel mode
     */
    constructor<Element>(someCount: Swift.Int, noneCount: Swift.Int, uniqueCount: Swift.Int, mode: Element[]);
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