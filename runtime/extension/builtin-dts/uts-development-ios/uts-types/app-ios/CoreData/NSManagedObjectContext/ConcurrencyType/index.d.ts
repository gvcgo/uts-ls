import * as CoreData from 'CoreData';

export namespace NSManagedObjectContext{
    /**
     * The concurrency types to use with a managed object context.
     */
    export class ConcurrencyType{
        /**
         * The concurrency type’s cardinal value.
         */
        rawValue: CoreData.NSManagedObjectContextConcurrencyType
        /**
         * Creates a concurrency type using the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: CoreData.NSManagedObjectContextConcurrencyType);
        /**
         * A concurrency type where the context performs its tasks on a private queue.
         */
        static privateQueue: CoreData.NSManagedObjectContext.ConcurrencyType
        /**
         * A concurrency type where the context performs its tasks on the main queue.
         */
        static mainQueue: CoreData.NSManagedObjectContext.ConcurrencyType
    }
}