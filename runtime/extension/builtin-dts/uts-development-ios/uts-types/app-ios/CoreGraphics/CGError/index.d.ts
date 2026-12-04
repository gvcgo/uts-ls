/**
 * A uniform type for result codes returned by functions in Core Graphics.
 */
export enum CGError{
    success,
    failure,
    illegalArgument,
    invalidConnection,
    invalidContext,
    cannotComplete,
    notImplemented,
    rangeCheck,
    typeCheck,
    invalidOperation,
    noneAvailable,
}