import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Self from 'Self';

/**
 * A protocol that defines how an attribute key decodes a value that corresponds to Markdown syntax.
 */
export interface MarkdownDecodableAttributedStringKey<MarkdownDecodableAttributedStringKey> extends AttributedStringKey{
    /**
     * Decodes a value from the provided decoder.
     * @paramLabel from
     */
    /**
     * The Markdown name associated with an attributed string key.
     */
    /**
     * The Markdown name associated with an attributed string key.
     */
    /**
     * Decodes a value from the provided decoder.
     * @paramLabel from
     */
}

export namespace MarkdownDecodableAttributedStringKey{
    export function decodeMarkdown<MarkdownDecodableAttributedStringKey>(from: Swift.Decoder): Self.Value;
    export var markdownName: Swift.String
    export var markdownName: Swift.String
    export function decodeMarkdown<MarkdownDecodableAttributedStringKey>(from: Swift.Decoder): Self.Value;
}