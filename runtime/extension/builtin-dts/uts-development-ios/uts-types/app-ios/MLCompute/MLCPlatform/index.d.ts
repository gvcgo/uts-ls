import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Foundation from 'Foundation';

/**
 * A utility class for setting global properties in the framework.
 */
export class MLCPlatform extends ObjectiveC.NSObject{
    /**
     * Sets the global random number generator seed value.
     * @paramLabel _
     */
    static setRNGSeedTo(param1: Foundation.NSNumber): void;
    /**
     * Returns the global random number generator seed value.
     */
    static getRNGseed(): Foundation.NSNumber;
    constructor();
}