import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The base class encapsulating a Tag-Length-Value record.
 */
export class TKTLVRecord extends ObjectiveC.NSObject{
    /**
     * The tag field of the record.
     */
    tag: Swift.UInt64
    /**
     * The value field of the record.
     */
    value: Foundation.Data
    /**
     * The record data, including the tag, length, and value fields.
     */
    data: Foundation.Data
    /**
     * Creates and returns a TLV record from by parsing the specified data.
     * @paramLabel from
     */
    constructor(from: Foundation.Data);
    /**
     * Creates and returns an array of TLV records from the specified data.
     * @paramLabel from
     */
    static sequenceOfRecords(from: Foundation.Data): CryptoTokenKit.TKTLVRecord[];
}