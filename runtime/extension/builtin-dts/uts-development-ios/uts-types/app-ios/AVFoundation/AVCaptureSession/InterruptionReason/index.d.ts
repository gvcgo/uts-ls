export namespace AVCaptureSession{
    /**
     * Constants identifying the reason a capture session was interrupted, found in an 
 user info dictionary.
     */
    export enum InterruptionReason{
        videoDeviceNotAvailableInBackground,
        audioDeviceInUseByAnotherClient,
        videoDeviceInUseByAnotherClient,
        videoDeviceNotAvailableWithMultipleForegroundApps,
        videoDeviceNotAvailableDueToSystemPressure,
    }
}