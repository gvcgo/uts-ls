import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

export class HKContactsPrescription extends HealthKit.HKVisionPrescription{
    rightEye: HealthKit.HKContactsLensSpecification
    leftEye: HealthKit.HKContactsLensSpecification
    brand: Swift.String
    /**
     * @paramLabel rightEyeSpecification
     * @paramLabel leftEyeSpecification
     * @paramLabel brand
     * @paramLabel dateIssued
     * @paramLabel expirationDate
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(rightEyeSpecification: HealthKit.HKContactsLensSpecification, leftEyeSpecification: HealthKit.HKContactsLensSpecification, brand: Swift.String, dateIssued: Foundation.Date, expirationDate: Foundation.Date, device: HealthKit.HKDevice, metadata: );
    /**
     * @paramLabel type
     * @paramLabel dateIssued
     * @paramLabel expirationDate
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKVisionPrescriptionType, dateIssued: Foundation.Date, expirationDate: Foundation.Date, device: HealthKit.HKDevice, metadata: );
}