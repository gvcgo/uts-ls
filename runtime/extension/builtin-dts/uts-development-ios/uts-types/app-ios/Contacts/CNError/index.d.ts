export * from "./Code"

import * as Swift from 'Swift';
import * as Contacts from 'Contacts';
import * as Foundation from 'Foundation';

/**
 * Error information that may be returned when using the methods of the Contacts framework.
 */
export class CNError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static communicationError: Contacts.CNError.Code
    static dataAccessError: Contacts.CNError.Code
    static authorizationDenied: Contacts.CNError.Code
    static noAccessableWritableContainers: Contacts.CNError.Code
    static unauthorizedKeys: Contacts.CNError.Code
    static featureDisabledByUser: Contacts.CNError.Code
    static recordDoesNotExist: Contacts.CNError.Code
    static insertedRecordAlreadyExists: Contacts.CNError.Code
    static containmentCycle: Contacts.CNError.Code
    static containmentScope: Contacts.CNError.Code
    static parentRecordDoesNotExist: Contacts.CNError.Code
    static recordIdentifierInvalid: Contacts.CNError.Code
    static recordNotWritable: Contacts.CNError.Code
    static parentContainerNotWritable: Contacts.CNError.Code
    static validationMultipleErrors: Contacts.CNError.Code
    static validationTypeMismatch: Contacts.CNError.Code
    static validationConfigurationError: Contacts.CNError.Code
    static predicateInvalid: Contacts.CNError.Code
    static policyViolation: Contacts.CNError.Code
    static clientIdentifierInvalid: Contacts.CNError.Code
    static clientIdentifierDoesNotExist: Contacts.CNError.Code
    static clientIdentifierCollision: Contacts.CNError.Code
    static changeHistoryExpired: Contacts.CNError.Code
    static changeHistoryInvalidAnchor: Contacts.CNError.Code
    static changeHistoryInvalidFetchRequest: Contacts.CNError.Code
    static vCardMalformed: Contacts.CNError.Code
    static vCardSummarizationError: Contacts.CNError.Code
    affectedRecords: Swift.AnyObject[]
    affectedRecordIdentifiers: Swift.String[]
    keyPaths: Swift.String[]
}