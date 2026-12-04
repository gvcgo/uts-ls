import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class CMRecordedPressureData extends CoreMotion.CMAmbientPressureData{
    identifier: Swift.UInt64
    startDate: Foundation.Date
    constructor();
}