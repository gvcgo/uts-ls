import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class MusicDeviceStdNoteParams{
    constructor();
    /**
     * @paramLabel argCount
     * @paramLabel mPitch
     * @paramLabel mVelocity
     */
    constructor(argCount: Swift.UInt32, mPitch: Swift.Float, mVelocity: Swift.Float);
}