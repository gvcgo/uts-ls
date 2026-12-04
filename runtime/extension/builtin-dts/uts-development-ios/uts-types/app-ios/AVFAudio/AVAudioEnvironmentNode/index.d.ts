import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that simulates a 3D audio environment.
 */
export class AVAudioEnvironmentNode extends AVFAudio.AVAudioNode{
    /**
     * Creates a new environment node object.
     */
    constructor();
    /**
     * The type of output hardware.
     */
    outputType: AVFAudio.AVAudioEnvironmentOutputType
    /**
     * The mixer’s output volume.
     */
    outputVolume: Swift.Float
    /**
     * An unused input bus.
     */
    nextAvailableInputBus: Swift.Int
    /**
     * The listener’s position in the 3D environment.
     */
    listenerPosition: AVFAudio.AVAudio3DPoint
    /**
     * The listener’s vector orientation in the environment.
     */
    listenerVectorOrientation: AVFAudio.AVAudio3DVectorOrientation
    /**
     * The listener’s angular orientation in the environment.
     */
    listenerAngularOrientation: AVFAudio.AVAudio3DAngularOrientation
    /**
     * The distance attenuation parameters for the environment.
     */
    distanceAttenuationParameters: AVFAudio.AVAudioEnvironmentDistanceAttenuationParameters
    /**
     * The reverb parameters for the environment.
     */
    reverbParameters: AVFAudio.AVAudioEnvironmentReverbParameters
    /**
     * An array of rendering algorithms applicable to the environment node.
     */
    applicableRenderingAlgorithms: Foundation.NSNumber[]
}