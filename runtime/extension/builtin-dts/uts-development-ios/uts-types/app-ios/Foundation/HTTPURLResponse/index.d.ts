import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The metadata associated with the response to an HTTP protocol URL load request.
 */
export class HTTPURLResponse extends Foundation.URLResponse{
    /**
     * Initializes an HTTP URL response object with a status code, protocol version, and response headers.
     * @paramLabel url
     * @paramLabel statusCode
     * @paramLabel httpVersion
     * @paramLabel headerFields
     */
    constructor(url: Foundation.URL, statusCode: Swift.Int, httpVersion: Swift.String, headerFields: );
    /**
     * The response’s HTTP status code.
     */
    statusCode: Swift.Int
    /**
     * All HTTP header fields of the response.
     */
    allHeaderFields: 
    /**
     * Returns the value that corresponds to the given header field.
     * @paramLabel forHTTPHeaderField
     */
    value(forHTTPHeaderField: Swift.String): Swift.String;
    /**
     * Returns a localized string corresponding to a specified HTTP status code.
     * @paramLabel forStatusCode
     */
    static localizedString(forStatusCode: Swift.Int): Swift.String;
    /**
     * Initializes an HTTP URL response object with a status code, protocol version, and response headers.
     * @paramLabel url
     * @paramLabel mimeType
     * @paramLabel expectedContentLength
     * @paramLabel textEncodingName
     */
    constructor(url: Foundation.URL, mimeType: Swift.String, expectedContentLength: Swift.Int, textEncodingName: Swift.String);
    /**
     * Initializes an HTTP URL response object with a status code, protocol version, and response headers.
     */
    constructor();
}