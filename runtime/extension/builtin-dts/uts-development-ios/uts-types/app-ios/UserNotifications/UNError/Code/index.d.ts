export namespace UNError{
    /**
     * Constants that identify notification errors.
     */
    export enum Code{
        notificationsNotAllowed,
        attachmentInvalidURL,
        attachmentUnrecognizedType,
        attachmentInvalidFileSize,
        attachmentNotInDataStore,
        attachmentMoveIntoDataStoreFailed,
        attachmentCorrupt,
        notificationInvalidNoDate,
        notificationInvalidNoContent,
        contentProvidingObjectNotAllowed,
        contentProvidingInvalid,
        badgeInputInvalid,
    }
}