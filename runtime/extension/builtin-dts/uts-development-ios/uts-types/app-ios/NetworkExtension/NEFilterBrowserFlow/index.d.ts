import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';

/**
 * A flow of network data, originating from a WebKit-based browser, that the filter examines.
 */
export class NEFilterBrowserFlow extends NetworkExtension.NEFilterFlow{
    /**
     * An 
 object containing the HTTP request of the flow.
     */
    request: Foundation.URLRequest
    /**
     * An 
 object containing the HTTP response of the flow.
     */
    response: Foundation.URLResponse
    /**
     * An 
 object containing the URL of the web page that caused this flow to be created.
     */
    parentURL: Foundation.URL
    constructor();
}