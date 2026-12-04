import * as RealityFoundation from 'RealityFoundation';

export class BindableValue<T>{
    /**
     * @paramLabel _
     * @paramLabel animatedValue
     */
    constructor<T>(param1: T, animatedValue: T);
    value: T
    baseValue: T
    animatedValue: T
}