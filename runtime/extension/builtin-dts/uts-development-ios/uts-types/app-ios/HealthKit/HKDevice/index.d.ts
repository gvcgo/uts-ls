import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * A device that generates data for HealthKit.
 */
export class HKDevice extends ObjectiveC.NSObject{
    /**
     * The user-facing name for the device.
     */
    name: Swift.String
    /**
     * A string representing the device’s manufacturer.
     */
    manufacturer: Swift.String
    /**
     * A string representing the device’s model.
     */
    model: Swift.String
    /**
     * An arbitrary string representing the hardware version of the device. 
     */
    hardwareVersion: Swift.String
    /**
     * An arbitrary string representing the current version of the firmware running on the device.
     */
    firmwareVersion: Swift.String
    /**
     * An arbitrary string representing the version of the software running on the device. 
     */
    softwareVersion: Swift.String
    /**
     * An identifier that uniquely identifies the device object on the hardware running this code.
     */
    localIdentifier: Swift.String
    /**
     * The device identifier portion of the US Food and Drug Administration’s Unique Device Identifier (UDI).
     */
    udiDeviceIdentifier: Swift.String
    /**
     * Initializes a new device object.
     * @paramLabel name
     * @paramLabel manufacturer
     * @paramLabel model
     * @paramLabel hardwareVersion
     * @paramLabel firmwareVersion
     * @paramLabel softwareVersion
     * @paramLabel localIdentifier
     * @paramLabel udiDeviceIdentifier
     */
    constructor(name: Swift.String, manufacturer: Swift.String, model: Swift.String, hardwareVersion: Swift.String, firmwareVersion: Swift.String, softwareVersion: Swift.String, localIdentifier: Swift.String, udiDeviceIdentifier: Swift.String);
    /**
     * returns a device object that represents the current device.
     */
    static local(): HealthKit.HKDevice;
}