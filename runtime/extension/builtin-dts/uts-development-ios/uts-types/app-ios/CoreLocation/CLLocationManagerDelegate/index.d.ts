import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';

/**
 * The methods that you use to receive events from an associated location manager object.
 */
export interface CLLocationManagerDelegate<CLLocationManagerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didUpdateLocations
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didUpdateLocations: CoreLocation.CLLocation[]): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didUpdateHeading
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didUpdateHeading: CoreLocation.CLHeading): void;
    /**
     * Asks the delegate whether the heading calibration alert should be displayed.
     * @paramLabel _
     */
    locationManagerShouldDisplayHeadingCalibration<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager): Swift.Bool;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didDetermineState
     * @paramLabel for
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didDetermineState: CoreLocation.CLRegionState, _for: CoreLocation.CLRegion): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didRangeBeacons
     * @paramLabel in
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didRangeBeacons: CoreLocation.CLBeacon[], _in: CoreLocation.CLBeaconRegion): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel rangingBeaconsDidFailFor
     * @paramLabel withError
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, rangingBeaconsDidFailFor: CoreLocation.CLBeaconRegion, withError: Error): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didRange
     * @paramLabel satisfying
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didRange: CoreLocation.CLBeacon[], satisfying: CoreLocation.CLBeaconIdentityConstraint): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didFailRangingFor
     * @paramLabel error
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didFailRangingFor: CoreLocation.CLBeaconIdentityConstraint, error: Error): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didEnterRegion
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didEnterRegion: CoreLocation.CLRegion): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didExitRegion
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didExitRegion: CoreLocation.CLRegion): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didFailWithError: Error): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel monitoringDidFailFor
     * @paramLabel withError
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, monitoringDidFailFor: CoreLocation.CLRegion, withError: Error): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didChangeAuthorization
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didChangeAuthorization: CoreLocation.CLAuthorizationStatus): void;
    /**
     * Tells the delegate when the app creates the location manager and when the authorization status changes.
     * @paramLabel _
     */
    locationManagerDidChangeAuthorization<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didStartMonitoringFor
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didStartMonitoringFor: CoreLocation.CLRegion): void;
    /**
     * Tells the delegate that location updates were paused. 
     * @paramLabel _
     */
    locationManagerDidPauseLocationUpdates<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager): void;
    /**
     * Tells the delegate that the delivery of location updates has resumed.
     * @paramLabel _
     */
    locationManagerDidResumeLocationUpdates<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didFinishDeferredUpdatesWithError
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didFinishDeferredUpdatesWithError: Error): void;
    /**
     * Tells the delegate that a new visit-related event was received.
     * @paramLabel _
     * @paramLabel didVisit
     */
    locationManager<CLLocationManagerDelegate>(param1: CoreLocation.CLLocationManager, didVisit: CoreLocation.CLVisit): void;
}