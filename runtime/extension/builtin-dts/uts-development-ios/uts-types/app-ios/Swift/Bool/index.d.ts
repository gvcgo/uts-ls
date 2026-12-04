import * as Swift from 'Swift';

/**
 * A value type whose instances are either 
 or 
.
 */
export class Bool{
    /**
     * Creates an instance of the conforming type from a data value.
     */
    constructor();
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel _
     */
    constructor(param1: Swift.Bool);
    /**
     * Returns a random Boolean value.
     * @paramLabel using
     */
    static random<T>(using: T): Swift.Bool;
    /**
     * Returns a random Boolean value.
     */
    static random(): Swift.Bool;
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel booleanLiteral
     */
    constructor(booleanLiteral: Swift.Bool);
    /**
     * A textual representation of the Boolean value.
     */
    description: Swift.String
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Toggles the Boolean variable’s value.
     */
    toggle(): void;
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * A mirror that reflects the 
 instance.
     */
    customMirror: Swift.Mirror
    /**
     * A custom playground Quick Look for the 
 instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}