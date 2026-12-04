import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An object that represents the data and action for a shared copy of pass.
 */
export class PKAddShareablePassConfiguration extends PassKit.PKAddSecureElementPassConfiguration{
    /**
     * Creates and error checks a new shareable pass-configuration object.
     * @paramLabel _
     * @paramLabel provisioningPolicyIdentifier
     * @paramLabel action
     * @paramLabel completion
     */
    static forPassMetaData(param1: PassKit.PKShareablePassMetadata[], provisioningPolicyIdentifier: Swift.String, action: PassKit.PKAddShareablePassConfigurationPrimaryAction, completion: (param0: [PassKit.PKAddShareablePassConfiguration, Error])=> void): void;
    /**
     * Creates and error checks a new shareable pass-configuration object.
     * @paramLabel _
     * @paramLabel provisioningPolicyIdentifier
     * @paramLabel action
     */
    static forPassMetaData(param1: PassKit.PKShareablePassMetadata[], provisioningPolicyIdentifier: Swift.String, action: PassKit.PKAddShareablePassConfigurationPrimaryAction): PassKit.PKAddShareablePassConfiguration;
    /**
     * Creates and error checks a new shareable pass-configuration object.
     * @paramLabel _
     * @paramLabel action
     * @paramLabel completion
     */
    static forPassMetadata(param1: PassKit.PKShareablePassMetadata[], action: PassKit.PKAddShareablePassConfigurationPrimaryAction, completion: (param0: [PassKit.PKAddShareablePassConfiguration, Error])=> void): void;
    /**
     * Creates and error checks a new shareable pass-configuration object.
     * @paramLabel _
     * @paramLabel action
     */
    static forPassMetadata(param1: PassKit.PKShareablePassMetadata[], action: PassKit.PKAddShareablePassConfigurationPrimaryAction): PassKit.PKAddShareablePassConfiguration;
    /**
     * The action that the system performs with the shareable pass.
     */
    primaryAction: PassKit.PKAddShareablePassConfigurationPrimaryAction
    /**
     * Information for a shareable pass.
     */
    credentialsMetadata: PassKit.PKShareablePassMetadata[]
    provisioningPolicyIdentifier: Swift.String
}