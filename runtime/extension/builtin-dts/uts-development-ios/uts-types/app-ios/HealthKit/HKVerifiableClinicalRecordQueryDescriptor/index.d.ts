import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A query interface that provides one-time access to a SMART Health Card or EU Digital COVID Certificate using Swift concurrency.
 */
export class HKVerifiableClinicalRecordQueryDescriptor{
    /**
     * The types of records returned by this query.
     */
    recordTypes: HealthKit.HKVerifiableClinicalRecordCredentialType[]
    /**
     * The source for the verifiable clinical records, for example from a SMART Health Card or an EU Digital COVID Certificate.
     */
    sourceTypes: HealthKit.HKVerifiableClinicalRecordSourceType[]
    /**
     * A predicate that limits the results returned by the query.
     */
    predicate: Foundation.NSPredicate
    /**
     * Creates a query descriptor for reading verifiable clinical records.
     * @paramLabel recordTypes
     * @paramLabel sourceTypes
     * @paramLabel predicate
     */
    constructor(recordTypes: HealthKit.HKVerifiableClinicalRecordCredentialType[], sourceTypes: HealthKit.HKVerifiableClinicalRecordSourceType[], predicate: Foundation.NSPredicate);
    /**
     * Runs a one-shot query that asynchronously reads matching clinical records.
     * @paramLabel for
     */
    result(_for: HealthKit.HKHealthStore): HealthKit.HKVerifiableClinicalRecord[];
}