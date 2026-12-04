import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * A token that indicates which generation of the persistent store is being accessed.
 */
export class NSQueryGenerationToken extends ObjectiveC.NSObject{
    /**
     * A token that informs a context to use the current generation.
     */
    static current: CoreData.NSQueryGenerationToken
    constructor();
}