import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The subject associated with a signed clinical record.
 */
export class HKVerifiableClinicalRecordSubject extends ObjectiveC.NSObject{
    /**
     * The subject’s full name.
     */
    fullName: Swift.String
    /**
     * The subject’s birthdate.
     */
    dateOfBirthComponents: Foundation.DateComponents
}