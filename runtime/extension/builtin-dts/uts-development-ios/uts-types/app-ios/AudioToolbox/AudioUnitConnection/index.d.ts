import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * An audio unit source-to-destination connection specification.
 */
export class AudioUnitConnection{
    constructor();
    /**
     * @paramLabel sourceAudioUnit
     * @paramLabel sourceOutputNumber
     * @paramLabel destInputNumber
     */
    constructor(sourceAudioUnit: Swift.OpaquePointer, sourceOutputNumber: Swift.UInt32, destInputNumber: Swift.UInt32);
}