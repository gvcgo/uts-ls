/**
 * A loss function.
 */
export enum MLCLossType{
    meanAbsoluteError,
    meanSquaredError,
    softmaxCrossEntropy,
    sigmoidCrossEntropy,
    categoricalCrossEntropy,
    hinge,
    huber,
    cosineDistance,
    log,
}