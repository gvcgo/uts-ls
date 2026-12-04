export * from "./CLVisit"
export * from "./CLRegionState"
export * from "./CLRegion"
export * from "./CLProximity"
export * from "./CLPlacemark"
export * from "./CLLocationSourceInformation"
export * from "./CLLocationPushServiceExtension"
export * from "./CLLocationPushServiceError"
export * from "./CLLocationManagerDelegate"
export * from "./CLLocationManager"
export * from "./CLLocationCoordinate2D"
export * from "./CLLocation"
export * from "./CLHeading"
export * from "./CLGeocoder"
export * from "./CLFloor"
export * from "./CLError"
export * from "./CLDeviceOrientation"
export * from "./CLCircularRegion"
export * from "./CLBeaconRegion"
export * from "./CLBeaconIdentityConstraint"
export * from "./CLBeacon"
export * from "./CLAuthorizationStatus"
export * from "./CLActivityType"
export * from "./CLAccuracyAuthorization"

import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 */
export function CLLocationCoordinate2DIsValid(param1: CoreLocation.CLLocationCoordinate2D): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CLLocationCoordinate2DMake(param1: Swift.Double, param2: Swift.Double): CoreLocation.CLLocationCoordinate2D;
export var CLLocationDistanceMax: Swift.Double
export var CLLocationPushServiceErrorDomain: Swift.String
export var CLTimeIntervalMax: Swift.Double
export var kCLDistanceFilterNone: Swift.Double
export var kCLErrorDomain: Swift.String
export var kCLErrorUserInfoAlternateRegionKey: Swift.String
export var kCLHeadingFilterNone: Swift.Double
export var kCLLocationAccuracyBest: Swift.Double
export var kCLLocationAccuracyBestForNavigation: Swift.Double
export var kCLLocationAccuracyHundredMeters: Swift.Double
export var kCLLocationAccuracyKilometer: Swift.Double
export var kCLLocationAccuracyNearestTenMeters: Swift.Double
export var kCLLocationAccuracyReduced: Swift.Double
export var kCLLocationAccuracyThreeKilometers: Swift.Double
export var kCLLocationCoordinate2DInvalid: CoreLocation.CLLocationCoordinate2D