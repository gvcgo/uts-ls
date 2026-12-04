export * from "./Configuration"

import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A base class for building token drivers.
 */
export class TKTokenDriver extends ObjectiveC.NSObject{
    /**
     * The token driver delegate.
     */
    delegate: CryptoTokenKit.TKTokenDriverDelegate
    constructor();
}