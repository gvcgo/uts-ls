/**
 * The types of result a batch delete request can provide when it executes.
 */
export enum NSBatchDeleteRequestResultType{
    resultTypeStatusOnly,
    resultTypeObjectIDs,
    resultTypeCount,
}