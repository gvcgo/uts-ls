import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class PKBarcodeEventConfigurationRequest extends ObjectiveC.NSObject{
    deviceAccountIdentifier: Swift.String
    configurationData: Foundation.Data
    configurationDataType: PassKit.PKBarcodeEventConfigurationDataType
    constructor();
}