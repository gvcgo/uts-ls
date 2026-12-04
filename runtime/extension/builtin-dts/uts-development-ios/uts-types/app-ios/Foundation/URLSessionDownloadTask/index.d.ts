import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A URL session task that stores downloaded data to a file.
 */
export class URLSessionDownloadTask extends Foundation.URLSessionTask{
    /**
     * Cancels a download and calls a callback with resume data for later use.
     * @paramLabel byProducingResumeData
     */
    cancel(byProducingResumeData: (param0: (Foundation.Data))=> void): void;
    cancelByProducingResumeData(): Foundation.Data;
    /**
     * Initializes a download task.
     */
    constructor();
    /**
     * Creates and initializes a download task.
     */
    static new(): URLSessionDownloadTask;
}