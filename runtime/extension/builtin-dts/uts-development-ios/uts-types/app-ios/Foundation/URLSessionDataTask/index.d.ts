import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A URL session task that returns downloaded data directly to the app in memory.
 */
export class URLSessionDataTask extends Foundation.URLSessionTask{
    constructor();
    static new(): URLSessionDataTask;
}