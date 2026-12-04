import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

export namespace MLSoundClassifier{
    /**
     * Parameters that affect the process of extracting sound features from
 
audio files.
     */
    export class FeatureExtractionParameters{
        /**
         * The proportion of overlap that the feature-extraction session uses
 
to analyze two consecutive windows in the audio data.
         */
        overlapFactor: Swift.Double
        /**
         * A time duration, in seconds, that determines how much audio data the
 
feature-extraction session reads each time it samples an audio file.
         */
        featureExtractionTimeWindowSize: Swift.Double
        /**
         * The algorithm type the session uses to extract features from audio
 
files.
         */
        featureExtractor: CreateML.MLSoundClassifier.ModelParameters.FeatureExtractorType
        /**
         * Creates the parameters for a feature-extraction session with a
 
default time window size.
         * @paramLabel overlapFactor
         * @paramLabel featureExtractor
         */
        constructor(overlapFactor: Swift.Double, featureExtractor: CreateML.MLSoundClassifier.ModelParameters.FeatureExtractorType);
        /**
         * Creates the parameters for a feature-extraction session with a
 
default time window size.
         * @paramLabel overlapFactor
         * @paramLabel featureExtractor
         * @paramLabel featureExtractionTimeWindowSize
         */
        constructor(overlapFactor: Swift.Double, featureExtractor: CreateML.MLSoundClassifier.ModelParameters.FeatureExtractorType, featureExtractionTimeWindowSize: Swift.Double);
    }
}