import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Audio panning information.
 */
export class AudioPanningInfo{
    /**
     * @paramLabel mPanningMode
     * @paramLabel mCoordinateFlags
     * @paramLabel mCoordinates
     * @paramLabel mGainScale
     * @paramLabel mOutputChannelMap
     */
    constructor(mPanningMode: AudioToolbox.AudioPanningMode, mCoordinateFlags: Swift.UInt32, mCoordinates: [Swift.Float, Swift.Float, Swift.Float], mGainScale: Swift.Float, mOutputChannelMap: Swift.UnsafePointer<CoreAudioTypes.AudioChannelLayout>);
}