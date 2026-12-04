export * from "./Scope"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as OSLog from 'OSLog';

/**
 * A set of entries from the unified logging system.
 */
export class OSLogStore extends ObjectiveC.NSObject{
    /**
     * Creates a log store based on a log archive.
     * @paramLabel scope
     */
    constructor(scope: OSLog.OSLogStore.Scope);
    /**
     * Creates a log store based on a log archive.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Returns a position representing time since the last boot in the series of entries.
     * @paramLabel date
     */
    position(date: Foundation.Date): OSLog.OSLogPosition;
    /**
     * Returns a position representing time since the last boot in the series of entries.
     * @paramLabel timeIntervalSinceEnd
     */
    position(timeIntervalSinceEnd: Swift.Double): OSLog.OSLogPosition;
    /**
     * Returns a position representing time since the last boot in the series of entries.
     * @paramLabel timeIntervalSinceLatestBoot
     */
    position(timeIntervalSinceLatestBoot: Swift.Double): OSLog.OSLogPosition;
    /**
     * Returns a sequence of log entries filtered by the parameters passed in.
     * @paramLabel with
     * @paramLabel at
     * @paramLabel matching
     */
    getEntries(_with: OSLog.OSLogEnumerator.Options, at: OSLog.OSLogPosition, matching: Foundation.NSPredicate): Swift.AnySequence<OSLog.OSLogEntry>;
}