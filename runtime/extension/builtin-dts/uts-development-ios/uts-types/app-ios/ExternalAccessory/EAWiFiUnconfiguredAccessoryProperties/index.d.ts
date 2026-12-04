import * as Swift from 'Swift';
import * as ExternalAccessory from 'ExternalAccessory';

/**
 * Options that can be combined using the C bitwise 
 operator to represent the properties of an unconfigured accessory.
 */
export class EAWiFiUnconfiguredAccessoryProperties{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The accessory indicates that it supports AirPlay.
     */
    static propertySupportsAirPlay: ExternalAccessory.EAWiFiUnconfiguredAccessoryProperties
    /**
     * The accessory indicates that it supports AirPrint.
     */
    static propertySupportsAirPrint: ExternalAccessory.EAWiFiUnconfiguredAccessoryProperties
    /**
     * The accessory indicates that it supports HomeKit.
     */
    static propertySupportsHomeKit: ExternalAccessory.EAWiFiUnconfiguredAccessoryProperties
}