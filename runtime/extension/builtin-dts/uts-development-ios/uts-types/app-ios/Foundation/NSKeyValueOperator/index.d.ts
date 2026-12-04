import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * These constants define the available array operators. See 
 for more information.
 */
export class NSKeyValueOperator{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The 
 array operator.
     */
    static averageKeyValueOperator: Foundation.NSKeyValueOperator
    /**
     * The 
 array operator.
     */
    static countKeyValueOperator: Foundation.NSKeyValueOperator
    /**
     * The 
 array operator.
     */
    static distinctUnionOfArraysKeyValueOperator: Foundation.NSKeyValueOperator
    /**
     * The 
 array operator.
     */
    static distinctUnionOfObjectsKeyValueOperator: Foundation.NSKeyValueOperator
    /**
     * The 
 array operator.
     */
    static distinctUnionOfSetsKeyValueOperator: Foundation.NSKeyValueOperator
    /**
     * The 
 array operator.
     */
    static maximumKeyValueOperator: Foundation.NSKeyValueOperator
    /**
     * The 
 array operator.
     */
    static minimumKeyValueOperator: Foundation.NSKeyValueOperator
    /**
     * The 
 array operator.
     */
    static sumKeyValueOperator: Foundation.NSKeyValueOperator
    /**
     * The 
 array operator.
     */
    static unionOfArraysKeyValueOperator: Foundation.NSKeyValueOperator
    /**
     * The 
 array operator.
     */
    static unionOfObjectsKeyValueOperator: Foundation.NSKeyValueOperator
    /**
     * The 
 array operator.
     */
    static unionOfSetsKeyValueOperator: Foundation.NSKeyValueOperator
}