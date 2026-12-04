import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Used to set factory presets for an audio unit.
 */
export class AUPreset{
    constructor();
    /**
     * @paramLabel presetNumber
     * @paramLabel presetName
     */
    constructor(presetNumber: Swift.Int32, presetName: Swift.Unmanaged<CoreFoundation.CFString>);
}