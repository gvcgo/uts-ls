export namespace CBATTError{
    /**
     * The possible errors returned by a GATT server (a remote peripheral) during Bluetooth low energy ATT transactions.
     */
    export enum Code{
        success,
        invalidHandle,
        readNotPermitted,
        writeNotPermitted,
        invalidPdu,
        insufficientAuthentication,
        requestNotSupported,
        invalidOffset,
        insufficientAuthorization,
        prepareQueueFull,
        attributeNotFound,
        attributeNotLong,
        insufficientEncryptionKeySize,
        invalidAttributeValueLength,
        unlikelyError,
        insufficientEncryption,
        unsupportedGroupType,
        insufficientResources,
    }
}