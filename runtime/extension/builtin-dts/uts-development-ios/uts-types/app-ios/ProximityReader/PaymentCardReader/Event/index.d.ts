export namespace PaymentCardReader{
    /**
     * An event you receive indicating the state or activity of the payment card reader.
     */
    export enum Event{
        updateProgress,
        notReady,
        readyForTap,
        cardDetected,
        removeCard,
        readCompleted,
        readRetry,
        readCancelled,
        readNotCompleted,
        pinEntryRequested,
        pinEntryCompleted,
    }
}