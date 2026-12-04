import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * Constants that specify the possible result types a fetch request can return.
 */
export class NSFetchRequestResultType{
    /**
     * Creates a fetch request result type using the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The request returns managed objects.
     */
    static managedObjectResultType: CoreData.NSFetchRequestResultType
    /**
     * The request returns managed object IDs.
     */
    static managedObjectIDResultType: CoreData.NSFetchRequestResultType
    /**
     * The request returns dictionaries.
     */
    static dictionaryResultType: CoreData.NSFetchRequestResultType
    /**
     * The request returns the count of the objects that match the request.
     */
    static countResultType: CoreData.NSFetchRequestResultType
}