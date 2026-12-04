export namespace EABluetoothAccessoryPickerError{
    /**
     * The error codes that may be passed in an error object for the Bluetooth picker completion block.
     */
    export enum Code{
        alreadyConnected,
        resultNotFound,
        resultCancelled,
        resultFailed,
    }
}