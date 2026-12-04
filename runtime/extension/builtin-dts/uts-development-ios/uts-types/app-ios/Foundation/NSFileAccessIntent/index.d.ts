import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * The details of a coordinated-read or coordinated-write operation.
 */
export class NSFileAccessIntent extends ObjectiveC.NSObject{
    /**
     * Returns a file access intent object for reading the given URL with the provided options.
     * @paramLabel with
     * @paramLabel options
     */
    static readingIntent(_with: Foundation.URL, options: Foundation.NSFileCoordinator.ReadingOptions): NSFileAccessIntent;
    /**
     * Returns a file access intent object for writing to the given URL with the provided options.
     * @paramLabel with
     * @paramLabel options
     */
    static writingIntent(_with: Foundation.URL, options: Foundation.NSFileCoordinator.WritingOptions): NSFileAccessIntent;
    /**
     * The current URL for the item managed by the file access intent instance. (read-only)
     */
    url: Foundation.URL
    constructor();
}