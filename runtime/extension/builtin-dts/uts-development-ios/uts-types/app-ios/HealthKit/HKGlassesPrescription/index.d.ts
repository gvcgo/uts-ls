import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

export class HKGlassesPrescription extends HealthKit.HKVisionPrescription{
    rightEye: HealthKit.HKGlassesLensSpecification
    leftEye: HealthKit.HKGlassesLensSpecification
    /**
     * @paramLabel rightEyeSpecification
     * @paramLabel leftEyeSpecification
     * @paramLabel dateIssued
     * @paramLabel expirationDate
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(rightEyeSpecification: HealthKit.HKGlassesLensSpecification, leftEyeSpecification: HealthKit.HKGlassesLensSpecification, dateIssued: Foundation.Date, expirationDate: Foundation.Date, device: HealthKit.HKDevice, metadata: );
    /**
     * @paramLabel type
     * @paramLabel dateIssued
     * @paramLabel expirationDate
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKVisionPrescriptionType, dateIssued: Foundation.Date, expirationDate: Foundation.Date, device: HealthKit.HKDevice, metadata: );
}