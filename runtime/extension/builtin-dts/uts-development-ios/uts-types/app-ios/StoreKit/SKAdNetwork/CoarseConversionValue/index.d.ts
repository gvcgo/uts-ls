import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

export namespace SKAdNetwork{
    export class CoarseConversionValue{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        static high: StoreKit.SKAdNetwork.CoarseConversionValue
        static medium: StoreKit.SKAdNetwork.CoarseConversionValue
        static low: StoreKit.SKAdNetwork.CoarseConversionValue
    }
}