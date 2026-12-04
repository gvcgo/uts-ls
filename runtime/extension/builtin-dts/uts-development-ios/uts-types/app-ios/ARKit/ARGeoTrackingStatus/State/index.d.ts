export namespace ARGeoTrackingStatus{
    /**
     * Values that are possible for the current state of geo-tracking.
     */
    export enum State{
        notAvailable,
        initializing,
        localizing,
        localized,
    }
}