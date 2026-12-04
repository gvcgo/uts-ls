import * as TabularData from 'TabularData';
import * as Any from 'Any';
import * as Swift from 'Swift';

/**
 * A type-erased categorical summary.
 */
export class AnyCategoricalSummary{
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
     * The number of unique elements.
     */
    uniqueCount: Swift.Int
    /**
     * The most common values in a column.
     */
    mode: any[]
    /**
     * The underlying type of 
.
     */
    modeType: Any.Type
    /**
     * Creates a type-erased categorical summary from a typed categorical summary.
     * @paramLabel _
     */
    constructor<T>(param1: TabularData.CategoricalSummary<T>);
    /**
     * Creates a type-erased categorical summary from a typed categorical summary.
     * @paramLabel _
     */
    constructor(param1: TabularData.CategoricalSummary<Swift.AnyHashable>);
}