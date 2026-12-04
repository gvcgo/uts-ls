/**
 * The result of an attempt to suppress automatic pass presentation.
 */
export enum PKAutomaticPassPresentationSuppressionResult{
    notSupported,
    alreadyPresenting,
    denied,
    cancelled,
    success,
}