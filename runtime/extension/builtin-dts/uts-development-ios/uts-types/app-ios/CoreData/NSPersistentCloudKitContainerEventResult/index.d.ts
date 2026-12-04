export * from "./ResultType"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * The result of a request to fetch persistent CloudKit container events.
 */
export class NSPersistentCloudKitContainerEventResult extends CoreData.NSPersistentStoreResult{
    /**
     * The result of the persistent CloudKit container event request, which the result type determines.
     */
    result: any
    /**
     * The type of result that the CloudKit container event fetch request returns.
     */
    resultType: CoreData.NSPersistentCloudKitContainerEventResult.ResultType
}