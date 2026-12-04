import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * An event that represents significant time-based events, including sunrise and sunset.
 */
export class HMSignificantEvent{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An event that fires at sunrise.
     */
    static sunrise: HomeKit.HMSignificantEvent
    /**
     * An event that fires at sunset.
     */
    static sunset: HomeKit.HMSignificantEvent
}