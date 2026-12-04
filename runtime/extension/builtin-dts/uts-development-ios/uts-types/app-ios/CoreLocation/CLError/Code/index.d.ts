export namespace CLError{
    /**
     * Error codes returned by the location manager object.
     */
    export enum Code{
        locationUnknown,
        denied,
        network,
        headingFailure,
        regionMonitoringDenied,
        regionMonitoringFailure,
        regionMonitoringSetupDelayed,
        regionMonitoringResponseDelayed,
        geocodeFoundNoResult,
        geocodeFoundPartialResult,
        geocodeCanceled,
        deferredFailed,
        deferredNotUpdatingLocation,
        deferredAccuracyTooLow,
        deferredDistanceFiltered,
        deferredCanceled,
        rangingUnavailable,
        rangingFailure,
        promptDeclined,
        historicalLocationError,
    }
}