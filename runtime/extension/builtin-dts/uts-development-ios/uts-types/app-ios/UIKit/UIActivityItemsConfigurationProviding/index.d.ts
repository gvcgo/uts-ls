import * as UIKit from 'UIKit';

/**
 * An interface that provides a source for shareable content to fulfill user requests to share current content.
 */
export interface UIActivityItemsConfigurationProviding<UIActivityItemsConfigurationProviding> extends NSObjectProtocol{
    /**
     * An object or value that specifies items to share.
     */
    activityItemsConfiguration: UIKit.UIActivityItemsConfigurationReading
}