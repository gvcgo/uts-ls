export namespace CBError{
    /**
     * The codes for errors that Core Bluetooth returns during Bluetooth transactions.
     */
    export enum Code{
        unknown,
        invalidParameters,
        invalidHandle,
        notConnected,
        outOfSpace,
        operationCancelled,
        connectionTimeout,
        peripheralDisconnected,
        uuidNotAllowed,
        alreadyAdvertising,
        connectionFailed,
        connectionLimitReached,
        unkownDevice,
        operationNotSupported,
        peerRemovedPairingInformation,
        encryptionTimedOut,
        tooManyLEPairedDevices,
    }
}