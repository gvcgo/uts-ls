/**
 * These constants are used as the value corresponding to the 
 in the user info dictionary of 
 and 
 notifications to identify the type of event leading to a change.
 */
export enum NSPersistentStoreUbiquitousTransitionType{
    accountAdded,
    accountRemoved,
    contentRemoved,
    initialImportCompleted,
}