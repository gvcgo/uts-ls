export namespace MLProgress{
    /**
     * Metrics you use to evaluate a model’s performance during a training
 
session.
     */
    export enum Metric{
        loss,
        contentLoss,
        styleLoss,
        accuracy,
        validationLoss,
        validationAccuracy,
        stylizedImageURL,
    }
}