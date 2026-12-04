import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

export class HKContactsLensSpecification extends HealthKit.HKLensSpecification{
    baseCurve: HealthKit.HKQuantity
    diameter: HealthKit.HKQuantity
    /**
     * @paramLabel sphere
     * @paramLabel cylinder
     * @paramLabel axis
     * @paramLabel addPower
     * @paramLabel baseCurve
     * @paramLabel diameter
     */
    constructor(sphere: HealthKit.HKQuantity, cylinder: HealthKit.HKQuantity, axis: HealthKit.HKQuantity, addPower: HealthKit.HKQuantity, baseCurve: HealthKit.HKQuantity, diameter: HealthKit.HKQuantity);
}