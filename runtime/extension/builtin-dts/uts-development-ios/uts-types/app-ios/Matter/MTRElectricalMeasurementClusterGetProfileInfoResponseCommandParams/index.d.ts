import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRElectricalMeasurementClusterGetProfileInfoResponseCommandParams extends ObjectiveC.NSObject{
    profileCount: Foundation.NSNumber
    profileIntervalPeriod: Foundation.NSNumber
    maxNumberOfIntervals: Foundation.NSNumber
    listOfAttributes: any[]
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}