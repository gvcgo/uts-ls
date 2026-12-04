import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * The identifiers that create correlation type objects.
 */
export class HKCorrelationTypeIdentifier{
    /**
     * Returns a newly initialized correlation type identifier using the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A correlation sample that combines a systolic sample and a diastolic sample into a single blood pressure reading.
     */
    static bloodPressure: HealthKit.HKCorrelationTypeIdentifier
    /**
     * Food correlation types combine any number of nutritional samples into a single food object.
     */
    static food: HealthKit.HKCorrelationTypeIdentifier
}