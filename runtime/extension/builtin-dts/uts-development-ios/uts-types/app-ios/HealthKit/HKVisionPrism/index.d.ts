import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

export class HKVisionPrism extends ObjectiveC.NSObject{
    amount: HealthKit.HKQuantity
    angle: HealthKit.HKQuantity
    verticalAmount: HealthKit.HKQuantity
    horizontalAmount: HealthKit.HKQuantity
    verticalBase: HealthKit.HKPrismBase
    horizontalBase: HealthKit.HKPrismBase
    eye: HealthKit.HKVisionEye
    /**
     * @paramLabel amount
     * @paramLabel angle
     * @paramLabel eye
     */
    constructor(amount: HealthKit.HKQuantity, angle: HealthKit.HKQuantity, eye: HealthKit.HKVisionEye);
    /**
     * @paramLabel verticalAmount
     * @paramLabel verticalBase
     * @paramLabel horizontalAmount
     * @paramLabel horizontalBase
     * @paramLabel eye
     */
    constructor(verticalAmount: HealthKit.HKQuantity, verticalBase: HealthKit.HKPrismBase, horizontalAmount: HealthKit.HKQuantity, horizontalBase: HealthKit.HKPrismBase, eye: HealthKit.HKVisionEye);
}