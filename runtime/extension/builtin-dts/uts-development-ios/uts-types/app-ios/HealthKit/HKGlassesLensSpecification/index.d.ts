import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

export class HKGlassesLensSpecification extends HealthKit.HKLensSpecification{
    vertexDistance: HealthKit.HKQuantity
    prism: HealthKit.HKVisionPrism
    farPupillaryDistance: HealthKit.HKQuantity
    nearPupillaryDistance: HealthKit.HKQuantity
    /**
     * @paramLabel sphere
     * @paramLabel cylinder
     * @paramLabel axis
     * @paramLabel addPower
     * @paramLabel vertexDistance
     * @paramLabel prism
     * @paramLabel farPupillaryDistance
     * @paramLabel nearPupillaryDistance
     */
    constructor(sphere: HealthKit.HKQuantity, cylinder: HealthKit.HKQuantity, axis: HealthKit.HKQuantity, addPower: HealthKit.HKQuantity, vertexDistance: HealthKit.HKQuantity, prism: HealthKit.HKVisionPrism, farPupillaryDistance: HealthKit.HKQuantity, nearPupillaryDistance: HealthKit.HKQuantity);
}