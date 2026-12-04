export * from "./Code"

import * as Swift from 'Swift';
import * as SafetyKit from 'SafetyKit';
import * as Foundation from 'Foundation';

export class SAError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static notAuthorized: SafetyKit.SAError.Code
    static notAllowed: SafetyKit.SAError.Code
    static invalidArgument: SafetyKit.SAError.Code
    static operationFailed: SafetyKit.SAError.Code
}