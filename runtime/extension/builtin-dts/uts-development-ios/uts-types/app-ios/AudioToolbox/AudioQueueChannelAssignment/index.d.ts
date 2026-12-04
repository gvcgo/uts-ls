import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioQueueChannelAssignment{
    /**
     * @paramLabel mDeviceUID
     * @paramLabel mChannelNumber
     */
    constructor(mDeviceUID: Swift.Unmanaged<CoreFoundation.CFString>, mChannelNumber: Swift.UInt32);
}