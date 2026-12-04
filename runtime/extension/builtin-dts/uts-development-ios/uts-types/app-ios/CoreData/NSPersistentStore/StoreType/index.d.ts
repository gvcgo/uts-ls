import * as CoreData from 'CoreData';
import * as Swift from 'Swift';

export namespace NSPersistentStore{
    /**
     * The types of persistent stores that Core Data supports.
     */
    export class StoreType{
        /**
         * The store type’s cardinal value.
         */
        rawValue: Swift.String
        /**
         * Creates a store type using the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        /**
         * A store that reads from and writes to a persistent SQLite database.
         */
        static sqlite: CoreData.NSPersistentStore.StoreType
        /**
         * A store that reads from and writes to a persistent binary file. 
         */
        static binary: CoreData.NSPersistentStore.StoreType
        /**
         * An ephemeral store that reads from and writes to memory only.
         */
        static inMemory: CoreData.NSPersistentStore.StoreType
    }
}