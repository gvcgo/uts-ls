/**
 * The types of rendering algorithms available per input bus of the environment node.
 */
export enum AVAudio3DMixingRenderingAlgorithm{
    equalPowerPanning,
    sphericalHead,
    HRTF,
    soundField,
    stereoPassThrough,
    HRTFHQ,
    auto,
}