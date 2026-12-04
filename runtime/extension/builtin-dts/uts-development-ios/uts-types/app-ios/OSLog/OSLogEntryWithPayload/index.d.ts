import * as OSLog from 'OSLog';
import * as Swift from 'Swift';

/**
 * A protocol defining subclasses that represent entries made using a handle and a format string.
 */
export interface OSLogEntryWithPayload<OSLogEntryWithPayload>{
    /**
     * The payload's category.
     */
    category: Swift.String
    /**
     * The payload's components.
     */
    components: OSLog.OSLogMessageComponent[]
    /**
     * The payload's format string.
     */
    formatString: Swift.String
    /**
     * The payload's subsystem.
     */
    subsystem: Swift.String
}