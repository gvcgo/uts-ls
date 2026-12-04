export namespace MLTextClassifier{
    /**
     * The feature extractors that are available to train a text classifier
 
using transfer learning.
     */
    export enum FeatureExtractorType{
        staticEmbedding,
        dynamicEmbedding,
        customEmbedding,
    }
}