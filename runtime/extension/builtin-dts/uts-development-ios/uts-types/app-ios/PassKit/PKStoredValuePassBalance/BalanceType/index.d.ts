import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

export namespace PKStoredValuePassBalance{
    /**
     * The type of value that the balance represents, such as money or points.
     */
    export class BalanceType{
        /**
         * Creates a balance type.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * An identifier indicating a balance that represents money.
         */
        static cash: PassKit.PKStoredValuePassBalance.BalanceType
        /**
         * An identifier indicating a balance that represents points.
         */
        static loyaltyPoints: PassKit.PKStoredValuePassBalance.BalanceType
    }
}