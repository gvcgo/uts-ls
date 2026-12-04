/**
 * The types of neuron filter to append to a convolution.
 */
export enum MPSCNNNeuronType{
    none,
    reLU,
    linear,
    sigmoid,
    hardSigmoid,
    tanH,
    absolute,
    softPlus,
    softSign,
    ELU,
    pReLU,
    reLUN,
    power,
    exponential,
    logarithm,
    geLU,
    count,
}