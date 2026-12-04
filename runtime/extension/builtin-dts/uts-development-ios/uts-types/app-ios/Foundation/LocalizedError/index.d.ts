import * as Swift from 'Swift';

/**
 * A specialized error that provides localized messages describing the error and why it occurred.
 */
export interface LocalizedError<LocalizedError> extends Error, Sendable{
    errorDescription: Swift.String
    failureReason: Swift.String
    recoverySuggestion: Swift.String
    helpAnchor: Swift.String
    errorDescription: Swift.String
    failureReason: Swift.String
    recoverySuggestion: Swift.String
    helpAnchor: Swift.String
}