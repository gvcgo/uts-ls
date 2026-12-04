import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSPersistentCloudKitContainer{
    /**
     * An object that represents activity in a persistent CloudKit container.
     */
    export class Event extends ObjectiveC.NSObject{
        /**
         * A unique identifier for the event in a container.
         */
        identifier: Foundation.UUID
        /**
         * The associated store identifier in the container for the event.
         */
        storeIdentifier: Swift.String
        /**
         * The type of event, either setup, import, or export.
         */
        type: CoreData.NSPersistentCloudKitContainer.EventType
        /**
         * The start date of the operation that the event represents.
         */
        startDate: Foundation.Date
        /**
         * The end date of the operation that the event represents.
         */
        endDate: Foundation.Date
        /**
         * A Boolean value that indicates whether the operation the event represents is successful.
         */
        succeeded: Swift.Bool
        /**
         * An error that indicates why an operation fails.
         */
        error: Error
    }
}