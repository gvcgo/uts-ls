import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * A description object used to define which properties are fetched from Core Data.
 */
export class NSFetchedPropertyDescription extends CoreData.NSPropertyDescription{
    /**
     * The fetch request of the receiver.
     */
    fetchRequest: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>
    constructor();
}