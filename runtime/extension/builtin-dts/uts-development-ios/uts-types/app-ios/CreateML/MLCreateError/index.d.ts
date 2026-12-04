/**
 * The errors Create ML throws while performing various operations, such as
 
training models, making predictions, writing models to a file system, and so
 
on.
 */
export enum MLCreateError{
    generic,
    type,
    io,
    cancelled,
    incompatibleParameters,
    modifiedTrainingData,
}