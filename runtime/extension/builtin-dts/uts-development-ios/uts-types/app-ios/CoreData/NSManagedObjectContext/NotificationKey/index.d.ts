export namespace NSManagedObjectContext{
    /**
     * Keys to access details in user info dictionaries of managed object context notifications.
     */
    export enum NotificationKey{
        queryGeneration,
        invalidatedAllObjects,
        insertedObjects,
        updatedObjects,
        deletedObjects,
        refreshedObjects,
        invalidatedObjects,
        insertedObjectIDs,
        updatedObjectIDs,
        deletedObjectIDs,
        refreshedObjectIDs,
        invalidatedObjectIDs,
    }
}