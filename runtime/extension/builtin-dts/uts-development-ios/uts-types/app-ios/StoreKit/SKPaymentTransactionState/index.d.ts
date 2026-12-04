/**
 * Values representing the state of a transaction.
 */
export enum SKPaymentTransactionState{
    purchasing,
    purchased,
    failed,
    restored,
    deferred,
}