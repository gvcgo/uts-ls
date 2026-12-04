import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRElectricalMeasurementClusterGetMeasurementProfileResponseCommandParams extends ObjectiveC.NSObject{
    startTime: Foundation.NSNumber
    status: Foundation.NSNumber
    profileIntervalPeriod: Foundation.NSNumber
    numberOfIntervalsDelivered: Foundation.NSNumber
    attributeId: Foundation.NSNumber
    intervals: any[]
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}