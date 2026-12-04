import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace AttributedString{
    /**
     * The position of attributed string text in its original Markdown source string.
     */
    export class MarkdownSourcePosition{
        /**
         * The line where the text begins in the Markdown source.
         */
        startLine: Swift.Int
        /**
         * The column where the text begins in the Markdown source.
         */
        startColumn: Swift.Int
        /**
         * The line where the text ends in the Markdown source.
         */
        endLine: Swift.Int
        /**
         * The column where the text ends in the Markdown source.
         */
        endColumn: Swift.Int
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel startLine
         * @paramLabel startColumn
         * @paramLabel endLine
         * @paramLabel endColumn
         */
        constructor(startLine: Swift.Int, startColumn: Swift.Int, endLine: Swift.Int, endColumn: Swift.Int);
        /**
         * Hashes the essential components of this value by feeding them into the given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * Encodes this value into the given encoder.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}