/**
 * Constants that indicate supported loss filter types.
 */
export enum MPSCNNLossType{
    meanAbsoluteError,
    meanSquaredError,
    softMaxCrossEntropy,
    sigmoidCrossEntropy,
    categoricalCrossEntropy,
    hinge,
    huber,
    cosineDistance,
    log,
    kullbackLeiblerDivergence,
    count,
}