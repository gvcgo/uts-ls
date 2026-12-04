export namespace AVCaptureOutput{
    /**
     * Constants that define reasons for why the system dropped a frame.
     */
    export enum DataDroppedReason{
        none,
        lateData,
        outOfBuffers,
        discontinuity,
    }
}