import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A structure that parses URLs into and constructs URLs from their constituent parts.  
 */
export class URLComponents{
    /**
     * Initializes with all components undefined.
     */
    constructor();
    /**
     * Initializes with all components undefined.
     * @paramLabel url
     * @paramLabel resolvingAgainstBaseURL
     */
    constructor(url: Foundation.URL, resolvingAgainstBaseURL: Swift.Bool);
    /**
     * Initializes with all components undefined.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * A URL created from the components.
     */
    url: Foundation.URL
    /**
     * Returns a URL based on the component settings and relative to a given base URL.
     * @paramLabel relativeTo
     */
    url(relativeTo: Foundation.URL): Foundation.URL;
    /**
     * A URL derived from the components object, in string form.
     */
    string: Swift.String
    /**
     * The scheme subcomponent of the URL.
     */
    scheme: Swift.String
    /**
     * The user subcomponent of the URL.
     */
    user: Swift.String
    /**
     * The password subcomponent of the URL.
     */
    password: Swift.String
    /**
     * The host subcomponent.
     */
    host: Swift.String
    /**
     * The port subcomponent.
     */
    port: Swift.Int
    /**
     * The path subcomponent.
     */
    path: Swift.String
    /**
     * The query subcomponent.
     */
    query: Swift.String
    /**
     * The fragment subcomponent.
     */
    fragment: Swift.String
    /**
     * The user subcomponent, percent-encoded.
     */
    percentEncodedUser: Swift.String
    /**
     * The password subcomponent, percent-encoded.
     */
    percentEncodedPassword: Swift.String
    /**
     * The host subcomponent, percent-encoded.
     */
    percentEncodedHost: Swift.String
    encodedHost: Swift.String
    /**
     * The path subcomponent, percent-encoded.
     */
    percentEncodedPath: Swift.String
    /**
     * The query subcomponent, percent-encoded.
     */
    percentEncodedQuery: Swift.String
    /**
     * The fragment subcomponent, percent-encoded.
     */
    percentEncodedFragment: Swift.String
    /**
     * Returns the character range of the scheme in the string returned by the string property.
     */
    rangeOfScheme: Swift.Range<Swift.String.Index>
    /**
     * Returns the character range of the user in the string returned by the string property.
     */
    rangeOfUser: Swift.Range<Swift.String.Index>
    /**
     * Returns the character range of the password in the string returned by the string property.
     */
    rangeOfPassword: Swift.Range<Swift.String.Index>
    /**
     * Returns the character range of the host in the string returned by the string property.
     */
    rangeOfHost: Swift.Range<Swift.String.Index>
    /**
     * Returns the character range of the port in the string returned by the string property.
     */
    rangeOfPort: Swift.Range<Swift.String.Index>
    /**
     * Returns the character range of the path in the string returned by the string property.
     */
    rangeOfPath: Swift.Range<Swift.String.Index>
    /**
     * Returns the character range of the query in the string returned by the string property.
     */
    rangeOfQuery: Swift.Range<Swift.String.Index>
    /**
     * Returns the character range of the fragment in the string returned by the string property.
     */
    rangeOfFragment: Swift.Range<Swift.String.Index>
    /**
     * An array of query items for the URL in the order in which they appear in the original query string.
     */
    queryItems: Foundation.URLQueryItem[]
    percentEncodedQueryItems: Foundation.URLQueryItem[]
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value for the URL components.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the URL components.
     */
    description: Swift.String
    /**
     * A textual description of the URL components suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the URL components.
     */
    customMirror: Swift.Mirror
    /**
     * Initializes with all components undefined.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}