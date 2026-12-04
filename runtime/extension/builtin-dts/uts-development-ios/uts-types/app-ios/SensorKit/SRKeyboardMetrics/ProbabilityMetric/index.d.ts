import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Foundation from 'Foundation';

export namespace SRKeyboardMetrics{
    export class ProbabilityMetric<UnitType> extends ObjectiveC.NSObject{
        /**
         * An array of sample values from the probability distribution.
         */
        distributionSampleValues: Foundation.Measurement<UnitType>[]
        constructor<UnitType>();
    }
}