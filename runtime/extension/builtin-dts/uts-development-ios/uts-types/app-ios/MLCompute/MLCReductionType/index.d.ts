/**
 * Constants that describe a reduction operation type.
 */
export enum MLCReductionType{
    none,
    sum,
    mean,
    max,
    min,
    argMax,
    argMin,
    l1Norm,
    any,
    all,
}