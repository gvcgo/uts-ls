import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * An object that implements encoding using Compact-TLV encoding according to ISO 7816-4.
 */
export class TKCompactTLVRecord extends CryptoTokenKit.TKTLVRecord{
    /**
     * Initializes a TLV record with the specified tag and value.
     * @paramLabel tag
     * @paramLabel value
     */
    constructor(tag: Swift.UInt8, value: Foundation.Data);
    /**
     * Initializes a TLV record with the specified tag and value.
     * @paramLabel from
     */
    constructor(from: Foundation.Data);
}