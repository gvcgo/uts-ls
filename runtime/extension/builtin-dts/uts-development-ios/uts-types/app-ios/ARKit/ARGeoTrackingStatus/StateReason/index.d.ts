export namespace ARGeoTrackingStatus{
    /**
     * The reasons for the app's geotracking status.
     */
    export enum StateReason{
        none,
        notAvailableAtLocation,
        needLocationPermissions,
        worldTrackingUnstable,
        waitingForLocation,
        waitingForAvailabilityCheck,
        geoDataNotLoaded,
        devicePointedTooLow,
        visualLocalizationFailed,
    }
}