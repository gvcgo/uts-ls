import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';

export class MLMetricKey extends CoreML.MLKey{
    static lossValue: CoreML.MLMetricKey
    static epochIndex: CoreML.MLMetricKey
    static miniBatchIndex: CoreML.MLMetricKey
}