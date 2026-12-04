import * as Any from 'Any';
import * as Swift from 'Swift';

export interface AnyColumnProtocol{
    /**
     * The name of the column type.
     */
    name: Swift.String
    /**
     * The number of elements in the column type.
     */
    count: Swift.Int
    /**
     * The underlying type of the column type’s elements.
     */
    wrappedElementType: Any.Type
}