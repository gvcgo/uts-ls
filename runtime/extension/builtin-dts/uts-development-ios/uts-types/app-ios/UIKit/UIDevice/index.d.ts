export * from "./BatteryState"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A representation of the current device.
 */
export class UIDevice extends ObjectiveC.NSObject{
    /**
     * An object that represents the current device.
     */
    static current: UIKit.UIDevice
    /**
     * The name of the device.
     */
    name: Swift.String
    /**
     * The model of the device.
     */
    model: Swift.String
    /**
     * The model of the device as a localized string.
     */
    localizedModel: Swift.String
    /**
     * The name of the operating system running on the device.
     */
    systemName: Swift.String
    /**
     * The current version of the operating system.
     */
    systemVersion: Swift.String
    /**
     * The physical orientation of the device.
     */
    orientation: UIKit.UIDeviceOrientation
    /**
     * An alphanumeric string that uniquely identifies a device to the app’s vendor.
     */
    identifierForVendor: Foundation.UUID
    /**
     * A Boolean value that indicates whether the device generates orientation notifications.
     */
    isGeneratingDeviceOrientationNotifications: Swift.Bool
    /**
     * Begins the generation of notifications of device orientation changes.
     */
    beginGeneratingDeviceOrientationNotifications(): void;
    /**
     * Ends the generation of notifications of device orientation changes.
     */
    endGeneratingDeviceOrientationNotifications(): void;
    /**
     * A Boolean value that indicates whether battery monitoring is enabled.
     */
    isBatteryMonitoringEnabled: Swift.Bool
    /**
     * The battery state for the device.
     */
    batteryState: UIKit.UIDevice.BatteryState
    /**
     * The battery charge level for the device.
     */
    batteryLevel: Swift.Float
    /**
     * A Boolean value that indicates whether proximity monitoring is enabled.
     */
    isProximityMonitoringEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the proximity sensor is close to the user.
     */
    proximityState: Swift.Bool
    /**
     * A Boolean value that indicates whether the current device supports multitasking.
     */
    isMultitaskingSupported: Swift.Bool
    /**
     * The style of interface to use on the current device.
     */
    userInterfaceIdiom: UIKit.UIUserInterfaceIdiom
    /**
     * Plays an input click in an enabled input view.
     */
    playInputClick(): void;
    constructor();
    /**
     * A notification that posts when the orientation of the device changes.
     */
    static orientationDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when battery state changes.
     */
    static batteryStateDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the battery level changes.
     */
    static batteryLevelDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the state of the proximity sensor changes.
     */
    static proximityStateDidChangeNotification: Foundation.NSNotification.Name
}