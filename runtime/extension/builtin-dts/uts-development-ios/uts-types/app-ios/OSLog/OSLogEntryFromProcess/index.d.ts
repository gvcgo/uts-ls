import * as Swift from 'Swift';

/**
 * A protocol that defines subclasses containing metadata about a process.
 */
export interface OSLogEntryFromProcess<OSLogEntryFromProcess>{
    /**
     * The activity identifier associated with the entry.
     */
    activityIdentifier: Swift.UInt64
    /**
     * The name of the process that made the entry.
     */
    process: Swift.String
    /**
     * The process identifier that made the entry.
     */
    processIdentifier: Swift.Int32
    /**
     * The name of the binary image that made the entry.
     */
    sender: Swift.String
    /**
     * The identifier of the thread that made the entry.
     */
    threadIdentifier: Swift.UInt64
}