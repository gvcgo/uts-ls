import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

/**
 * A collection type that represents multidimensional data in a data frame element.
 */
export class ShapedData<Element>{
    /**
     * An integer array that stores the size of each dimension in the corresponding element.
     */
    shape: Swift.Int[]
    /**
     * An integer array that stores the number of memory locations
 
that span the length of each dimension in the corresponding element.
     */
    strides: Swift.Int[]
    /**
     * A linear array that stores the elements of the multidimensional array.
     */
    contents: Element[]
    /**
     * Creates a multidimensional shaped array from a one-dimensional array.
     * @paramLabel shape
     * @paramLabel strides
     * @paramLabel contents
     */
    constructor<Element>(shape: Swift.Int[], strides: Swift.Int[], contents: Element[]);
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