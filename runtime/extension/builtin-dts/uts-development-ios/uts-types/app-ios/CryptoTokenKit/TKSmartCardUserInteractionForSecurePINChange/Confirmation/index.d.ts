import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

export namespace TKSmartCardUserInteractionForSecurePINChange{
    export class Confirmation{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static new: CryptoTokenKit.TKSmartCardUserInteractionForSecurePINChange.Confirmation
        static current: CryptoTokenKit.TKSmartCardUserInteractionForSecurePINChange.Confirmation
    }
}