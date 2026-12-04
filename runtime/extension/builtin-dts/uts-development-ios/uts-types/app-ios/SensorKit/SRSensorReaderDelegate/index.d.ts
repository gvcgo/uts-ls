import * as SensorKit from 'SensorKit';
import * as Swift from 'Swift';

/**
 * A set of callbacks the framework invokes to notify the app of sensor-related events.
 */
export interface SRSensorReaderDelegate<SRSensorReaderDelegate> extends NSObjectProtocol{
    /**
     * Provides the delegate with a fetch failure reason.
     * @paramLabel _
     * @paramLabel fetching
     * @paramLabel didFetchResult
     */
    sensorReader<SRSensorReaderDelegate>(param1: SensorKit.SRSensorReader, fetching: SensorKit.SRFetchRequest, didFetchResult: SensorKit.SRFetchResult<AnyObject>): Swift.Bool;
    /**
     * Provides the delegate with a fetch failure reason.
     * @paramLabel _
     * @paramLabel didCompleteFetch
     */
    sensorReader<SRSensorReaderDelegate>(param1: SensorKit.SRSensorReader, didCompleteFetch: SensorKit.SRFetchRequest): void;
    /**
     * Provides the delegate with a fetch failure reason.
     * @paramLabel _
     * @paramLabel fetching
     * @paramLabel failedWithError
     */
    sensorReader<SRSensorReaderDelegate>(param1: SensorKit.SRSensorReader, fetching: SensorKit.SRFetchRequest, failedWithError: Error): void;
    /**
     * Provides the delegate with a fetch failure reason.
     * @paramLabel _
     * @paramLabel didChange
     */
    sensorReader<SRSensorReaderDelegate>(param1: SensorKit.SRSensorReader, didChange: SensorKit.SRAuthorizationStatus): void;
    /**
     * Notifies the delegate when a reader starts recording.
     * @paramLabel _
     */
    sensorReaderWillStartRecording<SRSensorReaderDelegate>(param1: SensorKit.SRSensorReader): void;
    /**
     * Provides the delegate with a fetch failure reason.
     * @paramLabel _
     * @paramLabel startRecordingFailedWithError
     */
    sensorReader<SRSensorReaderDelegate>(param1: SensorKit.SRSensorReader, startRecordingFailedWithError: Error): void;
    /**
     * Notifies the delegate when a reader stops recording.
     * @paramLabel _
     */
    sensorReaderDidStopRecording<SRSensorReaderDelegate>(param1: SensorKit.SRSensorReader): void;
    /**
     * Provides the delegate with a fetch failure reason.
     * @paramLabel _
     * @paramLabel stopRecordingFailedWithError
     */
    sensorReader<SRSensorReaderDelegate>(param1: SensorKit.SRSensorReader, stopRecordingFailedWithError: Error): void;
    /**
     * Provides the delegate with a fetch failure reason.
     * @paramLabel _
     * @paramLabel didFetch
     */
    sensorReader<SRSensorReaderDelegate>(param1: SensorKit.SRSensorReader, didFetch: SensorKit.SRDevice[]): void;
    /**
     * Provides the delegate with a fetch failure reason.
     * @paramLabel _
     * @paramLabel fetchDevicesDidFailWithError
     */
    sensorReader<SRSensorReaderDelegate>(param1: SensorKit.SRSensorReader, fetchDevicesDidFailWithError: Error): void;
}