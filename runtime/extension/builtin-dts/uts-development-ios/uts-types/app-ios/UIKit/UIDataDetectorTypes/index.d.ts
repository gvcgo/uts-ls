import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that define the types of information to detect in text-based content.
 */
export class UIDataDetectorTypes{
    /**
     * Creates a data detector type with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option to detect strings with the format of a phone number.
     */
    static phoneNumber: UIKit.UIDataDetectorTypes
    /**
     * An option to detect strings with the format of a URL. 
     */
    static link: UIKit.UIDataDetectorTypes
    /**
     * An option to detect strings with the format of an address. 
     */
    static address: UIKit.UIDataDetectorTypes
    /**
     * An option to detect strings with the format of a calendar event. 
     */
    static calendarEvent: UIKit.UIDataDetectorTypes
    /**
     * An option to detect strings with the format of a tracking number from a package delivery company. 
     */
    static shipmentTrackingNumber: UIKit.UIDataDetectorTypes
    /**
     * An option to detect strings with the format of a flight number from an airline. 
     */
    static flightNumber: UIKit.UIDataDetectorTypes
    /**
     * An option to detect strings with the format of information that the user might want to look up.
     */
    static lookupSuggestion: UIKit.UIDataDetectorTypes
    static money: UIKit.UIDataDetectorTypes
    static physicalValue: UIKit.UIDataDetectorTypes
    /**
     * An option to detect all available types of data.
     */
    static all: UIKit.UIDataDetectorTypes
}