import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

export class PKPaymentOrderDetails extends ObjectiveC.NSObject{
    /**
     * @paramLabel orderTypeIdentifier
     * @paramLabel orderIdentifier
     * @paramLabel webServiceURL
     * @paramLabel authenticationToken
     */
    constructor(orderTypeIdentifier: Swift.String, orderIdentifier: Swift.String, webServiceURL: Foundation.URL, authenticationToken: Swift.String);
    orderTypeIdentifier: Swift.String
    orderIdentifier: Swift.String
    webServiceURL: Foundation.URL
    authenticationToken: Swift.String
}