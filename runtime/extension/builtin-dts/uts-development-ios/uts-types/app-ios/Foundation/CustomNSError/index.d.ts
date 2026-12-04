import * as Swift from 'Swift';

/**
 * A specialized error that provides a domain, error code, and user-info dictionary.
 */
export interface CustomNSError<CustomNSError> extends Error, Sendable{
    errorCode: Swift.Int
    errorUserInfo: 
    errorCode: Swift.Int
    errorUserInfo: 
    errorCode: Swift.Int
}

export namespace CustomNSError{
    export var errorDomain: Swift.String
    export var errorDomain: Swift.String
}