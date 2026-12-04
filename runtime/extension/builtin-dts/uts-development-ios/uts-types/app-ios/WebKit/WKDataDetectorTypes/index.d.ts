import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export class WKDataDetectorTypes{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static phoneNumber: WebKit.WKDataDetectorTypes
    static link: WebKit.WKDataDetectorTypes
    static address: WebKit.WKDataDetectorTypes
    static calendarEvent: WebKit.WKDataDetectorTypes
    static trackingNumber: WebKit.WKDataDetectorTypes
    static flightNumber: WebKit.WKDataDetectorTypes
    static lookupSuggestion: WebKit.WKDataDetectorTypes
    static all: WebKit.WKDataDetectorTypes
    static spotlightSuggestion: WebKit.WKDataDetectorTypes
}