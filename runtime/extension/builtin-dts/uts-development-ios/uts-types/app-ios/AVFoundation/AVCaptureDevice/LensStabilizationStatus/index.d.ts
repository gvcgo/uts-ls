export namespace AVCaptureDevice{
    /**
     * Constants that indicate the status of optical image stabilization hardware during a bracketed photo capture.
     */
    export enum LensStabilizationStatus{
        unsupported,
        off,
        active,
        outOfRange,
        unavailable,
    }
}