import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SensorKit from 'SensorKit';

/**
 * An object that establishes user authorization and records data for a particular sensor.
 */
export class SRSensorReader extends ObjectiveC.NSObject{
    /**
     * Initializes a new sensor reader object.
     * @paramLabel sensor
     */
    constructor(sensor: SensorKit.SRSensor);
    /**
     * Starts recording sensor data.
     */
    startRecording(): void;
    /**
     * Stops recording sensor data.
     */
    stopRecording(): void;
    /**
     * Acquires device information for all devices that store data for this reader’s sensor.
     */
    fetchDevices(): void;
    /**
     * Fetches the samples that a fetch request specifies.
     * @paramLabel _
     */
    fetch(param1: SensorKit.SRFetchRequest): void;
    /**
     * The status of the user’s agreement to let the app access this reader’s sensor.
     */
    authorizationStatus: SensorKit.SRAuthorizationStatus
    /**
     * The particular sensor that this object reads.
     */
    sensor: SensorKit.SRSensor
    /**
     * An object that responds to sensor-related events.
     */
    delegate: SensorKit.SRSensorReaderDelegate
    /**
     * Requests user permission to read one or more sensors.
     * @paramLabel sensors
     * @paramLabel completion
     */
    static requestAuthorization(sensors: Swift.Set<SensorKit.SRSensor>, completion: (param0: (Error))=> void): void;
    /**
     * Requests user permission to read one or more sensors.
     * @paramLabel sensors
     */
    static requestAuthorization(sensors: Swift.Set<SensorKit.SRSensor>): void;
}