import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that parses BER-encoded data and produces DER-encoded data for TLV records.
 */
export class TKBERTLVRecord extends CryptoTokenKit.TKTLVRecord{
    /**
     * Encodes a specified tag using BER-TLV tag encoding rules.
     * @paramLabel forTag
     */
    static data(forTag: Swift.UInt64): Foundation.Data;
    /**
     * Initializes a BER-TLV record with the specified tag and an array of TLV subrecords.
     * @paramLabel tag
     * @paramLabel value
     */
    constructor(tag: Swift.UInt64, value: Foundation.Data);
    /**
     * Initializes a BER-TLV record with the specified tag and an array of TLV subrecords.
     * @paramLabel tag
     * @paramLabel records
     */
    constructor(tag: Swift.UInt64, records: CryptoTokenKit.TKTLVRecord[]);
    /**
     * Initializes a BER-TLV record with the specified tag and an array of TLV subrecords.
     * @paramLabel from
     */
    constructor(from: Foundation.Data);
}