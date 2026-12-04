export * from "./Options"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as QuickLook from 'QuickLook';

/**
 * A scene configuration to preview items at the specified URLs.
 */
export class QLPreviewSceneActivationConfiguration extends UIKit.UIWindowScene.ActivationConfiguration{
    /**
     * Creates a preview scene configuration.
     * @paramLabel itemsAt
     * @paramLabel options
     */
    constructor(itemsAt: Foundation.URL[], options: QuickLook.QLPreviewSceneActivationConfiguration.Options);
}