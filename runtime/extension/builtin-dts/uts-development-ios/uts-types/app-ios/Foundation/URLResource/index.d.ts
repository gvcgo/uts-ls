import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A resource located at a particular file URL within a bundle.
 */
export class URLResource{
    /**
     * The bundle containing the resource.
     */
    bundle: Foundation.Bundle
    /**
     * The name of the resource in the bundle.
     */
    name: Swift.String
    /**
     * The subdirectory, if any, of the resource.
     */
    subdirectory: Swift.String
    /**
     * The bundle containing the resource.
     */
    locale: Foundation.Locale
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel name
     * @paramLabel subdirectory
     * @paramLabel locale
     * @paramLabel bundle
     */
    constructor(name: Swift.String, subdirectory: Swift.String, locale: Foundation.Locale, bundle: Foundation.Bundle);
    /**
     * Encodes the value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Hashes the essential components of the value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
}