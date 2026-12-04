/**
 * Options used to specify how a sample compare operation should be performed on a depth texture.
 */
export enum MTLCompareFunction{
    never,
    less,
    equal,
    lessEqual,
    greater,
    notEqual,
    greaterEqual,
    always,
}