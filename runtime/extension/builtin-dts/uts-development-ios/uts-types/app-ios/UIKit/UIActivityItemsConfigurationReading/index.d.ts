import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A set of methods adopted by an object so that the object can act as an activity items configuration.
 */
export interface UIActivityItemsConfigurationReading<UIActivityItemsConfigurationReading> extends NSObjectProtocol{
    /**
     * The item providers for the configuration.
     */
    itemProvidersForActivityItemsConfiguration: Foundation.NSItemProvider[]
    /**
     * Returns a Boolean value that indicates whether the activity items configuration supports the specified type of interaction.
     * @paramLabel interaction
     */
    activityItemsConfigurationSupports<UIActivityItemsConfigurationReading>(interaction: UIKit.UIActivityItemsConfigurationInteraction): Swift.Bool;
    /**
     * Returns the configuration for the specified metadata key.
     * @paramLabel key
     */
    activityItemsConfigurationMetadata<UIActivityItemsConfigurationReading>(key: UIKit.UIActivityItemsConfigurationMetadataKey): any;
    /**
     * Returns the configuration for a particular item for the specified metadata key.
     * @paramLabel at
     * @paramLabel key
     */
    activityItemsConfigurationMetadataForItem<UIActivityItemsConfigurationReading>(at: Swift.Int, key: UIKit.UIActivityItemsConfigurationMetadataKey): any;
    /**
     * Returns an activity items configuration preview for the specified item and preview size.
     * @paramLabel at
     * @paramLabel intent
     * @paramLabel suggestedSize
     */
    activityItemsConfigurationPreviewForItem<UIActivityItemsConfigurationReading>(at: Swift.Int, intent: UIKit.UIActivityItemsConfigurationPreviewIntent, suggestedSize: CoreFoundation.CGSize): Foundation.NSItemProvider;
    /**
     * The application activities, if any, for the configuration.
     */
    applicationActivitiesForActivityItemsConfiguration: UIKit.UIActivity[]
}