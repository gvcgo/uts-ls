import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

/**
 * A column identifier that stores a column’s name and the type of its elements.
 */
export class ColumnID<T>{
    /**
     * The name of the column the identifier represents.
     */
    name: Swift.String
    /**
     * Creates a column identifier.
     * @paramLabel _
     * @paramLabel _
     */
    constructor<T>(param1: Swift.String, param2: T);
    /**
     * A text representation of the column identifier.
     */
    description: Swift.String
}