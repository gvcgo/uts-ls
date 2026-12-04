export namespace ARError{
    /**
     * Codes that identify errors in ARKit.
     */
    export enum Code{
        unsupportedConfiguration,
        sensorUnavailable,
        sensorFailed,
        cameraUnauthorized,
        microphoneUnauthorized,
        locationUnauthorized,
        highResolutionFrameCaptureInProgress,
        highResolutionFrameCaptureFailed,
        worldTrackingFailed,
        geoTrackingNotAvailableAtLocation,
        geoTrackingFailed,
        invalidReferenceImage,
        invalidReferenceObject,
        invalidWorldMap,
        invalidConfiguration,
        invalidCollaborationData,
        insufficientFeatures,
        objectMergeFailed,
        fileIOFailed,
        requestFailed,
    }
}