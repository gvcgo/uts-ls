export namespace PaymentCardReaderSession{
    /**
     * Optional events you can observe during the card-reading process.
     */
    export enum Event{
        readyForTap,
        cardDetected,
        removeCard,
        completed,
        retry,
        readCancelled,
        readNotCompleted,
    }
}