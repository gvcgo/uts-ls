export * from "./Preview"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Information that you use to configure the sharing sheet for a pass.
 */
export class PKShareablePassMetadata extends ObjectiveC.NSObject{
    /**
     * Creates a shareable pass metadata object.
     * @paramLabel provisioningCredentialIdentifier
     * @paramLabel cardConfigurationIdentifier
     * @paramLabel sharingInstanceIdentifier
     * @paramLabel passThumbnailImage
     * @paramLabel ownerDisplayName
     * @paramLabel localizedDescription
     */
    constructor(provisioningCredentialIdentifier: Swift.String, cardConfigurationIdentifier: Swift.String, sharingInstanceIdentifier: Swift.String, passThumbnailImage: CoreGraphics.CGImage, ownerDisplayName: Swift.String, localizedDescription: Swift.String);
    /**
     * Creates a shareable pass metadata object.
     * @paramLabel provisioningCredentialIdentifier
     * @paramLabel sharingInstanceIdentifier
     * @paramLabel passThumbnailImage
     * @paramLabel ownerDisplayName
     * @paramLabel localizedDescription
     * @paramLabel accountHash
     * @paramLabel templateIdentifier
     * @paramLabel relyingPartyIdentifier
     * @paramLabel requiresUnifiedAccessCapableDevice
     */
    constructor(provisioningCredentialIdentifier: Swift.String, sharingInstanceIdentifier: Swift.String, passThumbnailImage: CoreGraphics.CGImage, ownerDisplayName: Swift.String, localizedDescription: Swift.String, accountHash: Swift.String, templateIdentifier: Swift.String, relyingPartyIdentifier: Swift.String, requiresUnifiedAccessCapableDevice: Swift.Bool);
    /**
     * Creates a shareable pass metadata object.
     * @paramLabel provisioningCredentialIdentifier
     * @paramLabel sharingInstanceIdentifier
     * @paramLabel cardTemplateIdentifier
     * @paramLabel preview
     */
    constructor(provisioningCredentialIdentifier: Swift.String, sharingInstanceIdentifier: Swift.String, cardTemplateIdentifier: Swift.String, preview: PassKit.PKShareablePassMetadata.Preview);
    /**
     * Creates a shareable pass metadata object.
     * @paramLabel provisioningCredentialIdentifier
     * @paramLabel sharingInstanceIdentifier
     * @paramLabel cardConfigurationIdentifier
     * @paramLabel preview
     */
    constructor(provisioningCredentialIdentifier: Swift.String, sharingInstanceIdentifier: Swift.String, cardConfigurationIdentifier: Swift.String, preview: PassKit.PKShareablePassMetadata.Preview);
    /**
     * A developer-defined value that represents the user credentials of a pass.
     */
    credentialIdentifier: Swift.String
    /**
     * A developer-defined unique value that you use to validate a shared pass.
     */
    sharingInstanceIdentifier: Swift.String
    /**
     * An identifier used in push notifications.
     */
    templateIdentifier: Swift.String
    cardTemplateIdentifier: Swift.String
    /**
     * A developer-defined value that represents the configuration of a pass.
     */
    cardConfigurationIdentifier: Swift.String
    requiresUnifiedAccessCapableDevice: Swift.Bool
    serverEnvironmentIdentifier: Swift.String
    preview: PassKit.PKShareablePassMetadata.Preview
    /**
     * A thumbnail image of a pass that the system displays on the sharing sheet.
     */
    passThumbnailImage: CoreGraphics.CGImage
    /**
     * A longer form of the pass description that the system displays on the sharing sheet.
     */
    localizedDescription: Swift.String
    /**
     * The name of the person that receives a shared pass.
     */
    ownerDisplayName: Swift.String
    /**
     * An Apple Push Notification push token.
     */
    accountHash: Swift.String
    /**
     * An identifier used in push notifications.
     */
    relyingPartyIdentifier: Swift.String
    /**
     * Creates a shareable pass metadata object.
     */
    constructor();
}