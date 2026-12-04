import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * A query for one-time access to a SMART Health Card or EU Digital COVID Certificate.
 */
export class HKVerifiableClinicalRecordQuery extends HealthKit.HKQuery{
    /**
     * The type of records that this query returns.
     */
    recordTypes: Swift.String[]
    /**
     * The format of the verifiable clinical record.
     */
    sourceTypes: HealthKit.HKVerifiableClinicalRecordSourceType[]
    /**
     * Creates a query for one-time access to a SMART Health Card.
     * @paramLabel recordTypes
     * @paramLabel predicate
     * @paramLabel resultsHandler
     */
    constructor(recordTypes: Swift.String[], predicate: Foundation.NSPredicate, resultsHandler: (param0: [HealthKit.HKVerifiableClinicalRecordQuery, HealthKit.HKVerifiableClinicalRecord[], Error])=> void);
    /**
     * Creates a query for one-time access to a SMART Health Card.
     * @paramLabel recordTypes
     * @paramLabel sourceTypes
     * @paramLabel predicate
     * @paramLabel resultsHandler
     */
    constructor(recordTypes: Swift.String[], sourceTypes: HealthKit.HKVerifiableClinicalRecordSourceType[], predicate: Foundation.NSPredicate, resultsHandler: (param0: [HealthKit.HKVerifiableClinicalRecordQuery, HealthKit.HKVerifiableClinicalRecord[], Error])=> void);
}