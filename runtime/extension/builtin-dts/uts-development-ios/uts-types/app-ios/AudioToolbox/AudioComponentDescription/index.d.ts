import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Identifying information for an audio component.
 */
export class AudioComponentDescription{
    constructor();
    /**
     * @paramLabel componentType
     * @paramLabel componentSubType
     * @paramLabel componentManufacturer
     * @paramLabel componentFlags
     * @paramLabel componentFlagsMask
     */
    constructor(componentType: Swift.UInt32, componentSubType: Swift.UInt32, componentManufacturer: Swift.UInt32, componentFlags: Swift.UInt32, componentFlagsMask: Swift.UInt32);
}