export * from "./Schedule"

import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class PKDisbursementRequest extends ObjectiveC.NSObject{
    amount: Foundation.NSDecimalNumber
    currencyCode: Swift.String
    countryCode: Swift.String
    requestSchedule: PassKit.PKDisbursementRequest.Schedule
    summaryItems: PassKit.PKPaymentSummaryItem[]
    constructor();
}