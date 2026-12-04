export * from "./InterfaceGroup"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A parsed ATR (Answer To Reset) message from a Smart Card. 
 */
export class TKSmartCardATR extends ObjectiveC.NSObject{
    /**
     * Initializes a 
 object from a provided data source.
     * @paramLabel bytes
     */
    constructor(bytes: Foundation.Data);
    /**
     * Initializes a 
 object from a provided data source.
     * @paramLabel source
     */
    constructor(source: (param0: void)=> Swift.Int32);
    /**
     * The ATR message data.
     */
    bytes: Foundation.Data
    /**
     * An array of protocols indicated in the ATR
     */
    protocols: Foundation.NSNumber[]
    /**
     * Returns the interface group with the specified protocol.
     * @paramLabel at
     */
    interfaceGroup(at: Swift.Int): CryptoTokenKit.TKSmartCardATR.InterfaceGroup;
    /**
     * Returns the interface group with the specified protocol.
     * @paramLabel for
     */
    interfaceGroup(_for: CryptoTokenKit.TKSmartCardProtocol): CryptoTokenKit.TKSmartCardATR.InterfaceGroup;
    /**
     * The ATR historical bytes, not including interface bytes or the TCK (check byte).
     */
    historicalBytes: Foundation.Data
    /**
     * A list of compact TLV records parsed from historical bytes.
     */
    historicalRecords: CryptoTokenKit.TKCompactTLVRecord[]
    /**
     * Initializes a 
 object from a provided data source.
     */
    constructor();
}