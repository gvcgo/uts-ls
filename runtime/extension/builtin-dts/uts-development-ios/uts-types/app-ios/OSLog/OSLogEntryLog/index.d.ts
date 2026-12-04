export * from "./Level"

import * as ObjectiveC from 'ObjectiveC';
import * as OSLog from 'OSLog';

/**
 * A log entry.
 */
export class OSLogEntryLog extends OSLog.OSLogEntry{
    /**
     * The log level of the entry.
     */
    level: OSLog.OSLogEntryLog.Level
    constructor();
}