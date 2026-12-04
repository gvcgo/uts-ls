import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * An audio unit parameter whose value can change in response to a change in its parent metaparameter.
 */
export class AUDependentParameter{
    constructor();
    /**
     * @paramLabel mScope
     * @paramLabel mParameterID
     */
    constructor(mScope: Swift.UInt32, mParameterID: Swift.UInt32);
}