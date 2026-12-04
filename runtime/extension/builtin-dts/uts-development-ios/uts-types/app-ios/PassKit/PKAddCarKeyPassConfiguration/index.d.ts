import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * A specialized configuration object that PassKit uses when it creates a digital car key.
 */
export class PKAddCarKeyPassConfiguration extends PassKit.PKAddSecureElementPassConfiguration{
    /**
     * Creates a digital car key configuration object.
     */
    constructor();
    /**
     * A one-time password that the vehicle manufacturer provides.
     */
    password: Swift.String
    /**
     * The wireless radio technology that the key uses.
     */
    supportedRadioTechnologies: PassKit.PKRadioTechnology
    manufacturerIdentifier: Swift.String
    provisioningTemplateIdentifier: Swift.String
}