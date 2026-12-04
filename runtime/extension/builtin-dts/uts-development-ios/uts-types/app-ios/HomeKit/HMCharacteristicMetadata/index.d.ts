import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Metadata that describes a characteristic’s value and that may be useful for presentation purposes.
 */
export class HMCharacteristicMetadata extends ObjectiveC.NSObject{
    /**
     * The minimum value for the characteristic.
     */
    minimumValue: Foundation.NSNumber
    /**
     * The maximum value for the characteristic.
     */
    maximumValue: Foundation.NSNumber
    /**
     * The minimum interval between values for the characteristic.
     */
    stepValue: Foundation.NSNumber
    /**
     * The maximum number of UTF-8 characters allowed in a characteristic that uses a string format.
     */
    maxLength: Foundation.NSNumber
    /**
     * The format of the values for the characteristic.
     */
    format: Swift.String
    /**
     * The units of the characteristic value.
     */
    units: Swift.String
    /**
     * A description of the characteristic provided by the accessory manufacturer.
     */
    manufacturerDescription: Swift.String
    /**
     * The subset of valid values supported by the characteristic when the format is of type unsigned integer.
     */
    validValues: Foundation.NSNumber[]
    constructor();
}