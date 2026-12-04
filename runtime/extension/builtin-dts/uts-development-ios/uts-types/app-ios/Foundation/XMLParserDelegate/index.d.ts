import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The interface an XML parser uses to inform its delegate about the content of the parsed document.
 */
export interface XMLParserDelegate<XMLParserDelegate> extends NSObjectProtocol{
    /**
     * Sent by the parser object to the delegate when it begins parsing a document.
     * @paramLabel _
     */
    parserDidStartDocument<XMLParserDelegate>(param1: Foundation.XMLParser): void;
    /**
     * Sent by the parser object to the delegate when it has successfully completed parsing.
     * @paramLabel _
     */
    parserDidEndDocument<XMLParserDelegate>(param1: Foundation.XMLParser): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundNotationDeclarationWithName
     * @paramLabel publicID
     * @paramLabel systemID
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundNotationDeclarationWithName: Swift.String, publicID: Swift.String, systemID: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundUnparsedEntityDeclarationWithName
     * @paramLabel publicID
     * @paramLabel systemID
     * @paramLabel notationName
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundUnparsedEntityDeclarationWithName: Swift.String, publicID: Swift.String, systemID: Swift.String, notationName: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundAttributeDeclarationWithName
     * @paramLabel forElement
     * @paramLabel type
     * @paramLabel defaultValue
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundAttributeDeclarationWithName: Swift.String, forElement: Swift.String, type: Swift.String, defaultValue: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundElementDeclarationWithName
     * @paramLabel model
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundElementDeclarationWithName: Swift.String, model: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundInternalEntityDeclarationWithName
     * @paramLabel value
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundInternalEntityDeclarationWithName: Swift.String, value: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundExternalEntityDeclarationWithName
     * @paramLabel publicID
     * @paramLabel systemID
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundExternalEntityDeclarationWithName: Swift.String, publicID: Swift.String, systemID: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel didStartElement
     * @paramLabel namespaceURI
     * @paramLabel qualifiedName
     * @paramLabel attributes
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, didStartElement: Swift.String, namespaceURI: Swift.String, qualifiedName: Swift.String, attributes: ): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel didEndElement
     * @paramLabel namespaceURI
     * @paramLabel qualifiedName
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, didEndElement: Swift.String, namespaceURI: Swift.String, qualifiedName: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel didStartMappingPrefix
     * @paramLabel toURI
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, didStartMappingPrefix: Swift.String, toURI: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel didEndMappingPrefix
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, didEndMappingPrefix: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundCharacters
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundCharacters: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundIgnorableWhitespace
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundIgnorableWhitespace: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundProcessingInstructionWithTarget
     * @paramLabel data
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundProcessingInstructionWithTarget: Swift.String, data: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundComment
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundComment: Swift.String): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel foundCDATA
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, foundCDATA: Foundation.Data): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel resolveExternalEntityName
     * @paramLabel systemID
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, resolveExternalEntityName: Swift.String, systemID: Swift.String): Foundation.Data;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel parseErrorOccurred
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, parseErrorOccurred: Error): void;
    /**
     * Sent by a parser object to its delegate when it encounters a notation declaration.
     * @paramLabel _
     * @paramLabel validationErrorOccurred
     */
    parser<XMLParserDelegate>(param1: Foundation.XMLParser, validationErrorOccurred: Error): void;
}