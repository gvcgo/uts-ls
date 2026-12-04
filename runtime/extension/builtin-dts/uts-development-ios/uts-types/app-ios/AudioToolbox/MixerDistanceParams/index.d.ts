import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class MixerDistanceParams{
    constructor();
    /**
     * @paramLabel mReferenceDistance
     * @paramLabel mMaxDistance
     * @paramLabel mMaxAttenuation
     */
    constructor(mReferenceDistance: Swift.Float, mMaxDistance: Swift.Float, mMaxAttenuation: Swift.Float);
}