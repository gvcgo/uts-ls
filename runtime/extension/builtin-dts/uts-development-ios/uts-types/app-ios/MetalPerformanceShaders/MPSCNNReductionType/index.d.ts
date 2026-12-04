/**
 * Constants that indicate supported reduction types.
 */
export enum MPSCNNReductionType{
    none,
    sum,
    mean,
    sumByNonZeroWeights,
    count,
}