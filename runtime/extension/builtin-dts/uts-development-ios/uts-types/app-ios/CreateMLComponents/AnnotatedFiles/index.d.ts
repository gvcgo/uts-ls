import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Foundation from 'Foundation';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class AnnotatedFiles{
    startIndex: Swift.Int
    endIndex: Swift.Int
    /**
     * @paramLabel after
     */
    index(after: Swift.Int): Swift.Int;
    /**
     * @paramLabel labeledByNamesAt
     * @paramLabel separator
     * @paramLabel index
     * @paramLabel type
     * @paramLabel continueOnFailure
     */
    constructor(labeledByNamesAt: Foundation.URL, separator: Swift.Character, index: Swift.Int, type: UniformTypeIdentifiers.UTType, continueOnFailure: Swift.Bool);
    /**
     * @paramLabel labeledBySubdirectoryNamesAt
     * @paramLabel type
     * @paramLabel continueOnFailure
     */
    constructor(labeledBySubdirectoryNamesAt: Foundation.URL, type: UniformTypeIdentifiers.UTType, continueOnFailure: Swift.Bool);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}