import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Describes an audio unit preset.
 */
export class AUPresetEvent{
    /**
     * @paramLabel scope
     * @paramLabel element
     * @paramLabel preset
     */
    constructor(scope: Swift.UInt32, element: Swift.UInt32, preset: Swift.Unmanaged<AnyObject>);
}