import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';

/**
 * A data object that contains a single rotation-rate measurement.
 */
export class CMRotationRateData extends CoreMotion.CMLogItem{
    /**
     * The rotation rate measured by the gyroscope.
     */
    rotationRate: CoreMotion.CMRotationRate
    constructor();
}