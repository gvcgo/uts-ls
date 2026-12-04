/**
 * The types of results from a persistent history change request.
 */
export enum NSPersistentHistoryResultType{
    statusOnly,
    objectIDs,
    count,
    transactionsOnly,
    changesOnly,
    transactionsAndChanges,
}