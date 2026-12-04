export * from "./Unit"

import * as S from 'S';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

export namespace Product{
    /**
     * Values that represent the duration of time between subscription renewals.
     */
    export class SubscriptionPeriod{
        /**
         * The increment of time that a subscription period is specified in.
         */
        unit: StoreKit.Product.SubscriptionPeriod.Unit
        /**
         * The number of period units.
         */
        value: Swift.Int
        /**
         * Hashes the essential components of this value by feeding them into the given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
        debugDescription: Swift.String
        /**
         * @paramLabel referenceDate
         */
        dateRange(referenceDate: Foundation.Date): Swift.Range<Foundation.Date>;
        /**
         * @paramLabel _
         * @paramLabel referenceDate
         */
        formatted<S>(param1: S, referenceDate: Foundation.Date): S.FormatOutput;
        /**
         * @paramLabel _
         * @paramLabel referenceDate
         */
        formatted<S>(param1: S, referenceDate: Foundation.Date): S.FormatOutput;
    }
}