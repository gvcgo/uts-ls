import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';

export class SRFetchResult<SampleType> extends ObjectiveC.NSObject{
    /**
     * A recording that the sensor reader fetches.
     */
    sample: SampleType
    /**
     * The time when the framework records the sample.
     */
    timestamp: SensorKit.SRAbsoluteTime
}