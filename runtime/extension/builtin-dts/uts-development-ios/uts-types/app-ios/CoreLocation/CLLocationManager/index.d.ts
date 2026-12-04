import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';

/**
 * The object that you use to start and stop the delivery of location-related events to your app.
 */
export class CLLocationManager extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean value indicating whether location services are enabled on the device.
     */
    static locationServicesEnabled(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the location manager is able to generate heading-related events.
     */
    static headingAvailable(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the significant-change location service is available on the device.
     */
    static significantLocationChangeMonitoringAvailable(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the device supports region monitoring using the specified class.
     * @paramLabel for
     */
    static isMonitoringAvailable(_for: Swift.AnyObject.Type): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the device supports ranging of beacons that use the iBeacon protocol. 
     */
    static isRangingAvailable(): Swift.Bool;
    /**
     * The current authorization status for the app.
     */
    authorizationStatus: CoreLocation.CLAuthorizationStatus
    /**
     * Returns the app’s authorization status for using location services.
     */
    static authorizationStatus(): CoreLocation.CLAuthorizationStatus;
    /**
     * A value that indicates the level of location accuracy the app has permission to use.
     */
    accuracyAuthorization: CoreLocation.CLAccuracyAuthorization
    /**
     * A Boolean value that indicates whether a widget is eligible to receive location updates.
     */
    isAuthorizedForWidgetUpdates: Swift.Bool
    /**
     * The delegate object to receive update events.
     */
    delegate: CoreLocation.CLLocationManagerDelegate
    /**
     * The type of user activity associated with the location updates.
     */
    activityType: CoreLocation.CLActivityType
    /**
     * The minimum distance (measured in meters) a device must move horizontally before an update event is generated.
     */
    distanceFilter: Swift.Double
    /**
     * The accuracy of the location data that your app wants to receive.
     */
    desiredAccuracy: Swift.Double
    /**
     * A Boolean value that indicates whether the location manager object may pause location updates.
     */
    pausesLocationUpdatesAutomatically: Swift.Bool
    /**
     * A Boolean value that indicates whether the app receives location updates when running in the background.
     */
    allowsBackgroundLocationUpdates: Swift.Bool
    /**
     * A Boolean indicating whether the status bar changes its appearance when an app uses location services in the background.
     */
    showsBackgroundLocationIndicator: Swift.Bool
    /**
     * The most recently retrieved user location. 
     */
    location: CoreLocation.CLLocation
    /**
     * The minimum angular change (measured in degrees) required to generate new heading events.
     */
    headingFilter: Swift.Double
    /**
     * The device orientation to use when computing heading values.
     */
    headingOrientation: CoreLocation.CLDeviceOrientation
    /**
     * The most recently reported heading. 
     */
    heading: CoreLocation.CLHeading
    /**
     * The largest boundary distance that can be assigned to a region.
     */
    maximumRegionMonitoringDistance: Swift.Double
    /**
     * The set of shared regions monitored by all location manager objects. 
     */
    monitoredRegions: Swift.Set<CoreLocation.CLRegion>
    /**
     * The set of regions currently being tracked using ranging.
     */
    rangedRegions: Swift.Set<CoreLocation.CLRegion>
    /**
     * The set of beacon constraints currently being tracked using ranging.
     */
    rangedBeaconConstraints: Swift.Set<CoreLocation.CLBeaconIdentityConstraint>
    /**
     * Requests the user’s permission to use location services while the app is in use.
     */
    requestWhenInUseAuthorization(): void;
    /**
     * Requests the user’s permission to use location services regardless of whether the app is in use.
     */
    requestAlwaysAuthorization(): void;
    /**
     * Requests the user’s permission to temporarily use location services with full accuracy.
     * @paramLabel withPurposeKey
     * @paramLabel completion
     */
    requestTemporaryFullAccuracyAuthorization(withPurposeKey: Swift.String, completion: (param0: (Error))=> void): void;
    /**
     * Requests the user’s permission to temporarily use location services with full accuracy.
     * @paramLabel withPurposeKey
     */
    requestTemporaryFullAccuracyAuthorization(withPurposeKey: Swift.String): void;
    /**
     * Requests the user’s permission to temporarily use location services with full accuracy.
     * @paramLabel withPurposeKey
     */
    requestTemporaryFullAccuracyAuthorization(withPurposeKey: Swift.String): void;
    /**
     * Starts the generation of updates that report the user’s current location. 
     */
    startUpdatingLocation(): void;
    /**
     * Stops the generation of location updates. 
     */
    stopUpdatingLocation(): void;
    /**
     * Requests the one-time delivery of the user’s current location.
     */
    requestLocation(): void;
    /**
     * Starts the generation of updates that report the user’s current heading.
     */
    startUpdatingHeading(): void;
    /**
     * Stops the generation of heading updates. 
     */
    stopUpdatingHeading(): void;
    /**
     * Dismisses the heading calibration view from the screen immediately.
     */
    dismissHeadingCalibrationDisplay(): void;
    /**
     * Starts the generation of updates based on significant location changes. 
     */
    startMonitoringSignificantLocationChanges(): void;
    /**
     * Stops the delivery of location events based on significant location changes.
     */
    stopMonitoringSignificantLocationChanges(): void;
    /**
     * Starts monitoring for the delivery of Apple Push Notification service (APNs) location pushes, and provides a device-specific token for sending pushes.
     * @paramLabel completion
     */
    startMonitoringLocationPushes(completion: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Starts monitoring for the delivery of Apple Push Notification service (APNs) location pushes, and provides a device-specific token for sending pushes.
     */
    startMonitoringLocationPushes(): Foundation.Data;
    /**
     * Stop monitoring for Apple Push Notification service (APNs) location pushes.
     */
    stopMonitoringLocationPushes(): void;
    /**
     * Stops monitoring the specified region.
     * @paramLabel for
     */
    stopMonitoring(_for: CoreLocation.CLRegion): void;
    /**
     * Starts monitoring the specified region for boundary crossings.
     * @paramLabel for
     */
    startMonitoring(_for: CoreLocation.CLRegion): void;
    /**
     * Retrieves the state of a region asynchronously.
     * @paramLabel for
     */
    requestState(_for: CoreLocation.CLRegion): void;
    /**
     * Starts the delivery of notifications for the specified beacon region.
     * @paramLabel in
     */
    startRangingBeacons(_in: CoreLocation.CLBeaconRegion): void;
    /**
     * Stops the delivery of notifications for the specified beacon region. 
     * @paramLabel in
     */
    stopRangingBeacons(_in: CoreLocation.CLBeaconRegion): void;
    /**
     * Starts the delivery of notifications for the specified beacon region.
     * @paramLabel satisfying
     */
    startRangingBeacons(satisfying: CoreLocation.CLBeaconIdentityConstraint): void;
    /**
     * Stops the delivery of notifications for the specified beacon region. 
     * @paramLabel satisfying
     */
    stopRangingBeacons(satisfying: CoreLocation.CLBeaconIdentityConstraint): void;
    /**
     * Asks the location manager to defer the delivery of location updates until the specified criteria are met.
     * @paramLabel untilTraveled
     * @paramLabel timeout
     */
    allowDeferredLocationUpdates(untilTraveled: Swift.Double, timeout: Swift.Double): void;
    /**
     * Cancels the deferral of location updates for this app. 
     */
    disallowDeferredLocationUpdates(): void;
    /**
     * Returns a Boolean value indicating whether the device supports deferred location updates. 
     */
    static deferredLocationUpdatesAvailable(): Swift.Bool;
    constructor();
    /**
     * Starts the delivery of visit-related events.
     */
    startMonitoringVisits(): void;
    /**
     * Stops the delivery of visit-related events.
     */
    stopMonitoringVisits(): void;
}