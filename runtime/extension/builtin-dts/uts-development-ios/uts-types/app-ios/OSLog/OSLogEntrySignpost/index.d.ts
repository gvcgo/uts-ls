export * from "./SignpostType"

import * as ObjectiveC from 'ObjectiveC';
import * as OSLog from 'OSLog';
import * as Swift from 'Swift';

/**
 * An entry containing a signpost.
 */
export class OSLogEntrySignpost extends OSLog.OSLogEntry{
    /**
     * The signpost's identifier.
     */
    signpostIdentifier: Swift.UInt64
    /**
     * The signpost's name.
     */
    signpostName: Swift.String
    /**
     * The signpost's type.
     */
    signpostType: OSLog.OSLogEntrySignpost.SignpostType
    constructor();
}