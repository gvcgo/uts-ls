export * from "./StoreCategory"

import * as ObjectiveC from 'ObjectiveC';
import * as OSLog from 'OSLog';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A single entry from the unified logging system.
 */
export class OSLogEntry extends ObjectiveC.NSObject{
    /**
     * The fully formatted message for the entry.
     */
    composedMessage: Swift.String
    /**
     * The timestamp of the entry.
     */
    date: Foundation.Date
    /**
     * The current log entry's storage tag.
     */
    storeCategory: OSLog.OSLogEntry.StoreCategory
    constructor();
}