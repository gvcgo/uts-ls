/**
 * The set of processing-unit configurations the model can use to make predictions.
 */
export enum MLComputeUnits{
    cpuOnly,
    cpuAndGPU,
    all,
    cpuAndNeuralEngine,
}