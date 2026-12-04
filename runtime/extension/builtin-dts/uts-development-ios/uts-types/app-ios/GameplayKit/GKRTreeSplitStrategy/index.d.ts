/**
 * Options that control how a tree balances its internal structure when adding elements, used with the 
 method.
 */
export enum GKRTreeSplitStrategy{
    halve,
    linear,
    quadratic,
    reduceOverlap,
}