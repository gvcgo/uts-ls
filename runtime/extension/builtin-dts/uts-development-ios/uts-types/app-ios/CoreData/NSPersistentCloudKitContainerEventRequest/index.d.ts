import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';

/**
 * A request to fetch setup, import, or export events in a persistent CloudKit container.
 */
export class NSPersistentCloudKitContainerEventRequest extends CoreData.NSPersistentStoreRequest{
    /**
     * The type of result that the request returns.
     */
    resultType: CoreData.NSPersistentCloudKitContainerEventResult.ResultType
    /**
     * Creates a fetch request for events that match a specified fetch request from a persistent CloudKit container.
     * @paramLabel after
     */
    static fetchEvents(after: Foundation.Date): NSPersistentCloudKitContainerEventRequest;
    /**
     * Creates a fetch request for events that match a specified fetch request from a persistent CloudKit container.
     * @paramLabel after
     */
    static fetchEvents(after: CoreData.NSPersistentCloudKitContainer.Event): NSPersistentCloudKitContainerEventRequest;
    /**
     * Creates a fetch request for events that match a specified fetch request from a persistent CloudKit container.
     * @paramLabel matchingFetch
     */
    static fetchEvents(matchingFetch: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>): NSPersistentCloudKitContainerEventRequest;
    /**
     * Creates a fetch request for all events in a persistent CloudKit container.
     */
    static fetchForEvents(): CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>;
    constructor();
}