export * from "./IntentType"
export * from "./TableColumn"
export * from "./Kind"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A type that defines presentation intent for blocks of characters like paragraphs, lists, block quotes, and tables.
 */
export class PresentationIntent{
    components: Foundation.PresentationIntent.IntentType[]
    count: Swift.Int
    debugDescription: Swift.String
    /**
     * @paramLabel _
     * @paramLabel identity
     * @paramLabel parent
     */
    constructor(param1: Foundation.PresentationIntent.Kind, identity: Swift.Int, parent: Foundation.PresentationIntent);
    /**
     * @paramLabel types
     */
    constructor(types: Foundation.PresentationIntent.IntentType[]);
    isValid: Swift.Bool
    indentationLevel: Swift.Int
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    hashValue: Swift.Int
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}