import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRElectricalMeasurementClusterGetMeasurementProfileCommandParams extends ObjectiveC.NSObject{
    attributeId: Foundation.NSNumber
    startTime: Foundation.NSNumber
    numberOfIntervals: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}