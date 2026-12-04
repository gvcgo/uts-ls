import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

export class HKVisionPrescription extends HealthKit.HKSample{
    prescriptionType: HealthKit.HKVisionPrescriptionType
    dateIssued: Foundation.Date
    expirationDate: Foundation.Date
    /**
     * @paramLabel type
     * @paramLabel dateIssued
     * @paramLabel expirationDate
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKVisionPrescriptionType, dateIssued: Foundation.Date, expirationDate: Foundation.Date, device: HealthKit.HKDevice, metadata: );
}