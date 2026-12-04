import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

export class HKLensSpecification extends ObjectiveC.NSObject{
    sphere: HealthKit.HKQuantity
    cylinder: HealthKit.HKQuantity
    axis: HealthKit.HKQuantity
    addPower: HealthKit.HKQuantity
}