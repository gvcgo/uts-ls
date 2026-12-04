import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

export interface AnyColumnPrototype{
    /**
     * The name of the column.
     */
    name: Swift.String
    /**
     * Creates a type-erased column.
     * @paramLabel capacity
     */
    makeColumn<AnyColumnPrototype>(capacity: Swift.Int): TabularData.AnyColumn;
}