import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The metadata associated with the response to a URL load request, independent of protocol and URL scheme.
 */
export class URLResponse extends ObjectiveC.NSObject{
    /**
     * Creates an initialized 
 object with the URL, MIME type, length, and text encoding set to given values.
     * @paramLabel url
     * @paramLabel mimeType
     * @paramLabel expectedContentLength
     * @paramLabel textEncodingName
     */
    constructor(url: Foundation.URL, mimeType: Swift.String, expectedContentLength: Swift.Int, textEncodingName: Swift.String);
    /**
     * The URL for the response.
     */
    url: Foundation.URL
    /**
     * The MIME type of the response.
     */
    mimeType: Swift.String
    /**
     * The expected length of the response’s content.
     */
    expectedContentLength: Swift.Int64
    /**
     * The name of the text encoding provided by the response’s originating source.
     */
    textEncodingName: Swift.String
    /**
     * A suggested filename for the response data.
     */
    suggestedFilename: Swift.String
    /**
     * Creates an initialized 
 object with the URL, MIME type, length, and text encoding set to given values.
     */
    constructor();
}