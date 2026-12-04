import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AUSpatialMixerRenderingFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static spatialMixerRenderingFlags_InterAuralDelay: AudioToolbox.AUSpatialMixerRenderingFlags
    static spatialMixerRenderingFlags_DistanceAttenuation: AudioToolbox.AUSpatialMixerRenderingFlags
}