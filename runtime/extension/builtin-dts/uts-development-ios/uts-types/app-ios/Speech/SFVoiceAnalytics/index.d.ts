import * as ObjectiveC from 'ObjectiveC';
import * as Speech from 'Speech';

/**
 * A collection of vocal analysis metrics.
 */
export class SFVoiceAnalytics extends ObjectiveC.NSObject{
    /**
     * The variation in pitch in each frame of a transcription segment, expressed as a percentage of the frame’s fundamental frequency.
     */
    jitter: Speech.SFAcousticFeature
    /**
     * The variation in vocal volume stability (amplitude) in each frame of a transcription segment, expressed in decibels.
     */
    shimmer: Speech.SFAcousticFeature
    /**
     * The highness or lowness of the tone (fundamental frequency) in each frame of a transcription segment, expressed as a logarithm.
     */
    pitch: Speech.SFAcousticFeature
    /**
     * The likelihood of a voice in each frame of a transcription segment, expressed as a probability in the range 
.
     */
    voicing: Speech.SFAcousticFeature
    constructor();
}