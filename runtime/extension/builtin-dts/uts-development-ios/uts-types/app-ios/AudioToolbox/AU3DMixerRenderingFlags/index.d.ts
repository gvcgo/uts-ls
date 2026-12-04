import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AU3DMixerRenderingFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static k3DMixerRenderingFlags_InterAuralDelay: AudioToolbox.AU3DMixerRenderingFlags
    static k3DMixerRenderingFlags_DopplerShift: AudioToolbox.AU3DMixerRenderingFlags
    static k3DMixerRenderingFlags_DistanceAttenuation: AudioToolbox.AU3DMixerRenderingFlags
    static k3DMixerRenderingFlags_DistanceFilter: AudioToolbox.AU3DMixerRenderingFlags
    static k3DMixerRenderingFlags_DistanceDiffusion: AudioToolbox.AU3DMixerRenderingFlags
    static k3DMixerRenderingFlags_LinearDistanceAttenuation: AudioToolbox.AU3DMixerRenderingFlags
    static k3DMixerRenderingFlags_ConstantReverbBlend: AudioToolbox.AU3DMixerRenderingFlags
}