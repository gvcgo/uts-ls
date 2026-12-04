/**
 * The possible states of a training session.
 */
export enum MLPhase{
    initialized,
    extractingFeatures,
    training,
    evaluating,
    inferencing,
}