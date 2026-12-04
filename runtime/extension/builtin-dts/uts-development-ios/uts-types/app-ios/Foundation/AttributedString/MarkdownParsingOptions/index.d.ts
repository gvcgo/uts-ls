export * from "./InterpretedSyntax"
export * from "./FailurePolicy"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace AttributedString{
    /**
     * Options that affect the parsing of Markdown content into an attributed string.
     */
    export class MarkdownParsingOptions{
        /**
         * A Boolean value that indicates whether parsing allows extensions to Markdown that specify extended attributes.
         */
        allowsExtendedAttributes: Swift.Bool
        /**
         * The syntax for interpreting a Markdown string.
         */
        interpretedSyntax: Foundation.AttributedString.MarkdownParsingOptions.InterpretedSyntax
        /**
         * The policy for handling a parsing failure.
         */
        failurePolicy: Foundation.AttributedString.MarkdownParsingOptions.FailurePolicy
        /**
         * The language code for this document.
         */
        languageCode: Swift.String
        /**
         * A Boolean value that indicates whether parsing applies attributes that indicate the position of attributed text in the original Markdown string.
         */
        appliesSourcePositionAttributes: Swift.Bool
        /**
         * Creates a Markdown parsing options instance with the specified values, optionally marking the source position of attributed text.
         * @paramLabel allowsExtendedAttributes
         * @paramLabel interpretedSyntax
         * @paramLabel failurePolicy
         * @paramLabel languageCode
         */
        constructor(allowsExtendedAttributes: Swift.Bool, interpretedSyntax: Foundation.AttributedString.MarkdownParsingOptions.InterpretedSyntax, failurePolicy: Foundation.AttributedString.MarkdownParsingOptions.FailurePolicy, languageCode: Swift.String);
        /**
         * Creates a Markdown parsing options instance with the specified values, optionally marking the source position of attributed text.
         * @paramLabel allowsExtendedAttributes
         * @paramLabel interpretedSyntax
         * @paramLabel failurePolicy
         * @paramLabel languageCode
         * @paramLabel appliesSourcePositionAttributes
         */
        constructor(allowsExtendedAttributes: Swift.Bool, interpretedSyntax: Foundation.AttributedString.MarkdownParsingOptions.InterpretedSyntax, failurePolicy: Foundation.AttributedString.MarkdownParsingOptions.FailurePolicy, languageCode: Swift.String, appliesSourcePositionAttributes: Swift.Bool);
    }
}