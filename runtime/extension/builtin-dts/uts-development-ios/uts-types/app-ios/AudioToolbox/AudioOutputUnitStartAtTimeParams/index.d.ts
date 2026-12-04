import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A timestamp for scheduled starting of an I/O audio unit.
 */
export class AudioOutputUnitStartAtTimeParams{
    constructor();
    /**
     * @paramLabel mTimestamp
     * @paramLabel mFlags
     */
    constructor(mTimestamp: CoreAudioTypes.AudioTimeStamp, mFlags: Swift.UInt32);
}