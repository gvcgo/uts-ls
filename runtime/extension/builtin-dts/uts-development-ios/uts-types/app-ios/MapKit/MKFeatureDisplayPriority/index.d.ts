import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * Constants indicating the display priority for annotations.
 */
export class MKFeatureDisplayPriority{
    /**
     * Creates a feature display priority using the specified raw floating point value.
     * @paramLabel _
     */
    constructor(param1: Swift.Float);
    /**
     * Creates a feature display priority using the specified raw floating point value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Float);
    rawValue: Swift.Float
    /**
     * A constant indicating that the item is required.
     */
    static required: MapKit.MKFeatureDisplayPriority
    /**
     * A constant indicating that the item's display priority is high.
     */
    static defaultHigh: MapKit.MKFeatureDisplayPriority
    /**
     * A constant indicating that the item's display priority is low.
     */
    static defaultLow: MapKit.MKFeatureDisplayPriority
}