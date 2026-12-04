import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A configuration that allows a responder to export data through a variety of interactions.
 */
export class UIActivityItemsConfiguration extends ObjectiveC.NSObject{
    /**
     * A local object that represents the configuration.
     */
    localObject: any
    /**
     * The types of interactions that the configuration supports.
     */
    supportedInteractions: UIKit.UIActivityItemsConfigurationInteraction[]
    /**
     * A closure that provides metadata for the activity items.
     */
    metadataProvider: (param0: (UIKit.UIActivityItemsConfigurationMetadataKey))=> any
    /**
     * A closure that provides metadata for each activity item.
     */
    perItemMetadataProvider: (param0: [Swift.Int, UIKit.UIActivityItemsConfigurationMetadataKey])=> any
    /**
     * A closure that provides previews for the activity items.
     */
    previewProvider: (param0: [Swift.Int, UIKit.UIActivityItemsConfigurationPreviewIntent, CoreFoundation.CGSize])=> Foundation.NSItemProvider
    /**
     * A closure that provides application acitivites for the activity items.
     */
    applicationActivitiesProvider: (param0: void)=> UIKit.UIActivity[]
    /**
     * Initializes and returns an activity items configuration with the specified item providers.
     * @paramLabel objects
     */
    constructor(objects: Foundation.NSItemProviderWriting[]);
    /**
     * Initializes and returns an activity items configuration with the specified item providers.
     * @paramLabel itemProviders
     */
    constructor(itemProviders: Foundation.NSItemProvider[]);
}