import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * A collection of properties that define 3D mixing properties.
 */
export interface AVAudio3DMixing<AVAudio3DMixing> extends NSObjectProtocol{
    /**
     * The type of rendering algorithm the mixer uses.
     */
    renderingAlgorithm: AVFAudio.AVAudio3DMixingRenderingAlgorithm
    /**
     * The source mode for the input bus of the audio environment node.
     */
    sourceMode: AVFAudio.AVAudio3DMixingSourceMode
    /**
     * The in-head mode for a point source.
     */
    pointSourceInHeadMode: AVFAudio.AVAudio3DMixingPointSourceInHeadMode
    /**
     * A value that changes the playback rate of the input signal.
     */
    rate: Swift.Float
    /**
     * A value that controls the blend of dry and reverb processed audio.
     */
    reverbBlend: Swift.Float
    /**
     * A value that simulates filtering of the direct path of sound due to an obstacle.
     */
    obstruction: Swift.Float
    /**
     * A value that simulates filtering of the direct and reverb paths of sound due to an obstacle.
     */
    occlusion: Swift.Float
    /**
     * The location of the source in the 3D environment.
     */
    position: AVFAudio.AVAudio3DPoint
}