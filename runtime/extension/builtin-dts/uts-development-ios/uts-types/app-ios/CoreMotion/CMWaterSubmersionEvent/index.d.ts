export * from "./State"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';

export class CMWaterSubmersionEvent extends ObjectiveC.NSObject{
    date: Foundation.Date
    state: CoreMotion.CMWaterSubmersionEvent.State
    constructor();
}