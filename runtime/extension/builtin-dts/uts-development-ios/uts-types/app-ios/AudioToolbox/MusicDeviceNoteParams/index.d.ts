import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class MusicDeviceNoteParams{
    constructor();
    /**
     * @paramLabel argCount
     * @paramLabel mPitch
     * @paramLabel mVelocity
     * @paramLabel mControls
     */
    constructor(argCount: Swift.UInt32, mPitch: Swift.Float, mVelocity: Swift.Float, mControls: (AudioToolbox.NoteParamsControlValue));
}