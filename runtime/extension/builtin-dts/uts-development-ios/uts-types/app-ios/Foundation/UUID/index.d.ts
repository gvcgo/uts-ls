import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A universally unique value to identify types, interfaces, and other items.
 */
export class UUID{
    /**
     * Returns the UUID as bytes.
     */
    uuid: [Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8]
    /**
     * Creates a UUID by decoding from the specified decoder.
     */
    constructor();
    /**
     * Creates a UUID by decoding from the specified decoder.
     * @paramLabel uuidString
     */
    constructor(uuidString: Swift.String);
    /**
     * Creates a UUID by decoding from the specified decoder.
     * @paramLabel uuid
     */
    constructor(uuid: [Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8]);
    /**
     * Returns a string created from the UUID, such as “E621E1F8-C36C-495A-93FC-0C247A3E6E5F”
     */
    uuidString: Swift.String
    /**
     * Hashes the essential components of the value by feeding them into the specified hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * A textual description of the UUID.
     */
    description: Swift.String
    /**
     * A textual description of the UUID suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * The computed hash value of the UUID.
     */
    hashValue: Swift.Int
    /**
     * A mirror that reflects the UUID.
     */
    customMirror: Swift.Mirror
    /**
     * Creates a UUID by decoding from the specified decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes the UUID into the specified encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}