import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as PassKit from 'PassKit';

export namespace PKShareablePassMetadata{
    export class Preview extends ObjectiveC.NSObject{
        /**
         * @paramLabel passThumbnail
         * @paramLabel localizedDescription
         */
        constructor(passThumbnail: CoreGraphics.CGImage, localizedDescription: Swift.String);
        /**
         * @paramLabel templateIdentifier
         */
        constructor(templateIdentifier: Swift.String);
        passThumbnailImage: CoreGraphics.CGImage
        localizedDescription: Swift.String
        ownerDisplayName: Swift.String
        provisioningTemplateIdentifier: Swift.String
    }
}