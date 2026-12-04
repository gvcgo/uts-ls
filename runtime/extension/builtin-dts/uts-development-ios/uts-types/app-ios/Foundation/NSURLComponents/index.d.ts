import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that parses URLs into and constructs URLs from their constituent parts that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior. 
 */
export class NSURLComponents extends ObjectiveC.NSObject{
    /**
     * Initializes a URL components object by parsing the URL from an 
 object.
     */
    constructor();
    /**
     * Initializes a URL components object by parsing the URL from an 
 object.
     * @paramLabel url
     * @paramLabel resolvingAgainstBaseURL
     */
    constructor(url: Foundation.URL, resolvingAgainstBaseURL: Swift.Bool);
    /**
     * Initializes a URL components object by parsing the URL from an 
 object.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * A URL object derived from the components object.
     */
    url: Foundation.URL
    /**
     * Returns a URL object derived from the components object.
     * @paramLabel relativeTo
     */
    url(relativeTo: Foundation.URL): Foundation.URL;
    /**
     * A URL derived from the components object, in string form.
     */
    string: Swift.String
    /**
     * The scheme URL component, or 
 if not present.
     */
    scheme: Swift.String
    /**
     * The username URL subcomponent, or 
 if not present.
     */
    user: Swift.String
    /**
     * The password URL subcomponent, or 
 if not present.
     */
    password: Swift.String
    /**
     * The host URL subcomponent, or 
 if not present.
     */
    host: Swift.String
    /**
     * The port number URL component, or 
 if not present.
     */
    port: Foundation.NSNumber
    /**
     * The path URL component, or 
 if not present.
     */
    path: Swift.String
    /**
     * The query URL component as a string, or 
 if not present.
     */
    query: Swift.String
    /**
     * The fragment URL component (the part after a 
 symbol), or 
 if not present.
     */
    fragment: Swift.String
    /**
     * The username URL subcomponent expressed as a URL-encoded string, or 
 if not present.
     */
    percentEncodedUser: Swift.String
    /**
     * The password URL subcomponent expressed as a URL-encoded string, or 
 if not present.
     */
    percentEncodedPassword: Swift.String
    /**
     * The host URL subcomponent expressed as a URL-encoded string, or 
 if not present.
     */
    percentEncodedHost: Swift.String
    /**
     * The path URL component expressed as a URL-encoded string, or 
 if not present.
     */
    percentEncodedPath: Swift.String
    /**
     * The query URL component expressed as a URL-encoded string, or 
 if not present.
     */
    percentEncodedQuery: Swift.String
    /**
     * The fragment URL component (the part after a 
 symbol) expressed as a URL-encoded string, or 
 if not present.
     */
    percentEncodedFragment: Swift.String
    encodedHost: Swift.String
    /**
     * Returns the character range of the scheme in the string returned by the string property.
     */
    rangeOfScheme: Foundation._NSRange
    /**
     * Returns the character range of the user in the string returned by the string property.
     */
    rangeOfUser: Foundation._NSRange
    /**
     * Returns the character range of the password in the string returned by the string property.
     */
    rangeOfPassword: Foundation._NSRange
    /**
     * Returns the character range of the host in the string returned by the string property.
     */
    rangeOfHost: Foundation._NSRange
    /**
     * Returns the character range of the port in the string returned by the string property.
     */
    rangeOfPort: Foundation._NSRange
    /**
     * Returns the character range of the path in the string returned by the string property.
     */
    rangeOfPath: Foundation._NSRange
    /**
     * Returns the character range of the query in the string returned by the string property.
     */
    rangeOfQuery: Foundation._NSRange
    /**
     * Returns the character range of the fragment in the string returned by the string property.
     */
    rangeOfFragment: Foundation._NSRange
    /**
     * The query URL component as an array of name/value pairs.
     */
    queryItems: Foundation.URLQueryItem[]
    percentEncodedQueryItems: Foundation.URLQueryItem[]
}