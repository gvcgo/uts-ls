export * from "./ExternalEntityResolvingPolicy"
export * from "./ErrorCode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An event driven parser of XML documents (including DTD declarations).
 */
export class XMLParser extends ObjectiveC.NSObject{
    /**
     * Initializes a parser with the XML contents from the specified stream and parses it.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Initializes a parser with the XML contents from the specified stream and parses it.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Initializes a parser with the XML contents from the specified stream and parses it.
     * @paramLabel stream
     */
    constructor(stream: Foundation.InputStream);
    /**
     * A delegate object that receives messages about the parsing process.
     */
    delegate: Foundation.XMLParserDelegate
    /**
     * A Boolean value that determines whether the parser reports the namespaces and qualified names of elements.
     */
    shouldProcessNamespaces: Swift.Bool
    /**
     * A Boolean value that determines whether the parser reports the prefixes indicating the scope of namespace declarations.
     */
    shouldReportNamespacePrefixes: Swift.Bool
    externalEntityResolvingPolicy: Foundation.XMLParser.ExternalEntityResolvingPolicy
    allowedExternalEntityURLs: Swift.Set<Foundation.URL>
    /**
     * Starts the event-driven parsing operation.
     */
    parse(): Swift.Bool;
    /**
     * Stops the parser object.
     */
    abortParsing(): void;
    /**
     * An 
 object from which you can obtain information about a parsing error.
     */
    parserError: Error
    /**
     * A Boolean value that determines whether the parser reports declarations of external entities.
     */
    shouldResolveExternalEntities: Swift.Bool
    /**
     * Initializes a parser with the XML contents from the specified stream and parses it.
     */
    constructor();
    /**
     * Indicates an error in XML parsing.
     */
    static errorDomain: Swift.String
    /**
     * The public identifier of the external entity referenced in the XML document.
     */
    publicID: Swift.String
    /**
     * The system identifier of the external entity referenced in the XML document.
     */
    systemID: Swift.String
    /**
     * The line number of the XML document being processed by the parser.
     */
    lineNumber: Swift.Int
    /**
     * The column number of the XML document being processed by the parser.
     */
    columnNumber: Swift.Int
}