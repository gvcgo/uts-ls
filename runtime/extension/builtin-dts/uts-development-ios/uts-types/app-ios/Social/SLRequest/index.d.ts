import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Social from 'Social';

/**
 * An object that you use to assemble an HTTP request for communicating with a social media service. 
 */
export class SLRequest extends ObjectiveC.NSObject{
    /**
     * Initializes a newly created request object with the specified properties.
     * @paramLabel forServiceType
     * @paramLabel requestMethod
     * @paramLabel url
     * @paramLabel parameters
     */
    constructor(forServiceType: Swift.String, requestMethod: Social.SLRequestMethod, url: Foundation.URL, parameters: );
    /**
     * The method to use for this request.
     */
    requestMethod: Social.SLRequestMethod
    /**
     * The destination URL for this request.
     */
    url: Foundation.URL
    /**
     * The parameters for this request.
     */
    parameters: 
    /**
     * Specifies a named multipart POST body for this request.
     * @paramLabel _
     * @paramLabel withName
     * @paramLabel type
     * @paramLabel filename
     */
    addMultipartData(param1: Foundation.Data, withName: Swift.String, type: Swift.String, filename: Swift.String): void;
    /**
     * Returns an authorized URL request that can be sent using an 
 object.
     */
    preparedURLRequest(): Foundation.URLRequest;
    /**
     * Performs an asynchronous request and calls the specified handler when done.
     * @paramLabel handler
     */
    perform(handler: Social.SLRequestHandler): void;
    /**
     * Initializes a newly created request object with the specified properties.
     */
    constructor();
}