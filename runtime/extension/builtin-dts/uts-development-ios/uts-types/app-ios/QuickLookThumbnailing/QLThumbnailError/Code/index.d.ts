export namespace QLThumbnailError{
    /**
     * Error codes that may be returned when generating a thumbnail.
     */
    export enum Code{
        generationFailed,
        savingToURLFailed,
        noCachedThumbnail,
        noCloudThumbnail,
        requestInvalid,
        requestCancelled,
    }
}