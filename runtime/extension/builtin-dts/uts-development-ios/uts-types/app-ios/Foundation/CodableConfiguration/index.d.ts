import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class CodableConfiguration<T, ConfigurationProvider>{
    /**
     * The underlying value to make codable, using data from the configuration provider.
     */
    wrappedValue: T
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel wrappedValue
     */
    constructor<T, ConfigurationProvider>(wrappedValue: T);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel wrappedValue
     * @paramLabel from
     */
    constructor<T, ConfigurationProvider>(wrappedValue: T, from: ConfigurationProvider);
    /**
     * Encodes the value into the given encoder.
     * @paramLabel to
     */
    encode<T, ConfigurationProvider>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor<T, ConfigurationProvider>(from: Swift.Decoder);
    /**
     * Hashes the essential components of this value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash<T, ConfigurationProvider>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel wrappedValue
     * @paramLabel from
     */
    constructor<T, ConfigurationProvider>(wrappedValue: T, from: Swift.KeyPath<Foundation.AttributeScopes>);
}