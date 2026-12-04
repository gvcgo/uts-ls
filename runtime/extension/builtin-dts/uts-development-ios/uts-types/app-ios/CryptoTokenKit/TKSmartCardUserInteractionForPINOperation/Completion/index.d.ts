import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

export namespace TKSmartCardUserInteractionForPINOperation{
    export class Completion{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static maxLength: CryptoTokenKit.TKSmartCardUserInteractionForPINOperation.Completion
        static key: CryptoTokenKit.TKSmartCardUserInteractionForPINOperation.Completion
        static timeout: CryptoTokenKit.TKSmartCardUserInteractionForPINOperation.Completion
    }
}