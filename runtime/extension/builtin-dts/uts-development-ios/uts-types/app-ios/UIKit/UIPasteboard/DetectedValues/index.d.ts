import * as DataDetection from 'DataDetection';
import * as Swift from 'Swift';

export namespace UIPasteboard{
    export class DetectedValues{
        patterns: Swift.Set<Swift.PartialKeyPath>
        probableWebURL: Swift.String
        probableWebSearch: Swift.String
        number: Swift.Double
        links: DataDetection.DDMatchLink[]
        phoneNumbers: DataDetection.DDMatchPhoneNumber[]
        emailAddresses: DataDetection.DDMatchEmailAddress[]
        postalAddresses: DataDetection.DDMatchPostalAddress[]
        calendarEvents: DataDetection.DDMatchCalendarEvent[]
        shipmentTrackingNumbers: DataDetection.DDMatchShipmentTrackingNumber[]
        flightNumbers: DataDetection.DDMatchFlightNumber[]
        moneyAmounts: DataDetection.DDMatchMoneyAmount[]
    }
}