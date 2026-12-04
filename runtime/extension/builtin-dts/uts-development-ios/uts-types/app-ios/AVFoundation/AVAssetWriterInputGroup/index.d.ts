import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * A group of inputs with tracks that are mutually exclusive to each other for playback or processing.
 */
export class AVAssetWriterInputGroup extends AVFoundation.AVMediaSelectionGroup{
    /**
     * Creates a group for the asset writer inputs.
     * @paramLabel inputs
     * @paramLabel defaultInput
     */
    constructor(inputs: AVFoundation.AVAssetWriterInput[], defaultInput: AVFoundation.AVAssetWriterInput);
    /**
     * The inputs with tracks that are mutually exclusive to each other for playback or processing.
     */
    inputs: AVFoundation.AVAssetWriterInput[]
    /**
     * The default input for the group.
     */
    defaultInput: AVFoundation.AVAssetWriterInput
}