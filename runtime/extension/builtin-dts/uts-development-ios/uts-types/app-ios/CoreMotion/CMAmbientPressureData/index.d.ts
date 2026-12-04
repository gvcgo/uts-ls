import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';

export class CMAmbientPressureData extends CoreMotion.CMLogItem{
    pressure: Foundation.Measurement<Foundation.UnitPressure>
    temperature: Foundation.Measurement<Foundation.UnitTemperature>
    constructor();
}