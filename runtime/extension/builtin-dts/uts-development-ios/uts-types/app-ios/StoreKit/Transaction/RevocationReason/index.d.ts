import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

export namespace Transaction{
    /**
     * Reasons that describe why the App Store may refund a transaction or revoke it from family sharing.
     */
    export class RevocationReason{
        rawValue: Swift.Int
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        /**
         * Customer canceled the transaction due to an actual or perceived issue within your app.
         */
        static developerIssue: StoreKit.Transaction.RevocationReason
        /**
         * Customer canceled the transaction for other reasons.
         */
        static other: StoreKit.Transaction.RevocationReason
        /**
         * The localized text that describes the revocation reason.
         */
        localizedDescription: Swift.String
    }
}