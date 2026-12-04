export * from "./Justification"
export * from "./Encoding"
export * from "./Charset"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * The formatting properties for a PIN, such as character encoding and length constraints.
 */
export class TKSmartCardPINFormat extends ObjectiveC.NSObject{
    /**
     * The format of PIN characters. 
 by default.
     */
    charset: CryptoTokenKit.TKSmartCardPINFormat.Charset
    /**
     * The encoding of PIN characters. 
 by default.
     */
    encoding: CryptoTokenKit.TKSmartCardPINFormat.Encoding
    /**
     * The minimum number of characters to form a valid PIN. 
 by default.
     */
    minPINLength: Swift.Int
    /**
     * The maximum number of characters to form a valid PIN. 
 by default.
     */
    maxPINLength: Swift.Int
    /**
     * The total length of the PIN block in bytes. 
 by default.
     */
    pinBlockByteLength: Swift.Int
    /**
     * The justification within the PIN block. 
 by default.
     */
    pinJustification: CryptoTokenKit.TKSmartCardPINFormat.Justification
    /**
     * The offset, in bits, within the PIN block to mark a location for filling in the formatted PIN, which is justified with respect to the 
 property value. 
 by default.
     */
    pinBitOffset: Swift.Int
    /**
     * The offset, in bits, within the PIN block to mark a location for filling in the PIN length, which is always left justified. 
 by default.
     */
    pinLengthBitOffset: Swift.Int
    /**
     * The size, in bits, of the PIN length field. If set to 
, PIN length is not written. 
 by default.
     */
    pinLengthBitSize: Swift.Int
    constructor();
}