import * as Swift from 'Swift';
import * as SensorKit from 'SensorKit';

/**
 * The sensors an app can read.
 */
export class SRSensor{
    /**
     * Creates a sensor from raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A sensor that provides ambient light information.
     */
    static ambientLightSensor: SensorKit.SRSensor
    /**
     * A sensor that provides acceleration motion data.
     */
    static accelerometer: SensorKit.SRSensor
    /**
     * A sensor that provides rotation motion data.
     */
    static rotationRate: SensorKit.SRSensor
    /**
     * A sensor that provides information about the user’s frequently visited locations.
     */
    static visits: SensorKit.SRSensor
    /**
     * A sensor that provides information about the user's steps.
     */
    static pedometerData: SensorKit.SRSensor
    /**
     * A sensor that provides information about the user’s device usage.
     */
    static deviceUsageReport: SensorKit.SRSensor
    /**
     * A sensor that provides information about the user’s use of the Messages app.
     */
    static messagesUsageReport: SensorKit.SRSensor
    /**
     * A sensor that reports the amount of time that the user is on phone calls.
     */
    static phoneUsageReport: SensorKit.SRSensor
    /**
     * A sensor that describes the watch’s position on the wrist.
     */
    static onWristState: SensorKit.SRSensor
    /**
     * A sensor that provides information about the user’s keyboard usage.
     */
    static keyboardMetrics: SensorKit.SRSensor
    /**
     * A sensor that provides data describing a user's speech to Siri.
     */
    static siriSpeechMetrics: SensorKit.SRSensor
    /**
     * A sensor that provides data describing a user’s speech during phone calls.
     */
    static telephonySpeechMetrics: SensorKit.SRSensor
    /**
     * A sensor that provides pressure and temperature metrics.
     */
    static ambientPressure: SensorKit.SRSensor
}