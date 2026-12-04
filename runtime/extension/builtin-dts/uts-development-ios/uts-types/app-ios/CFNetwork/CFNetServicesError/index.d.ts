/**
 * Error codes that may be returned by CFNetServices functions or passed to CFNetServices callback functions.
 */
export enum CFNetServicesError{
    unknown,
    collision,
    notFound,
    inProgress,
    badArgument,
    cancel,
    invalid,
    timeout,
    missingRequiredConfiguration,
}