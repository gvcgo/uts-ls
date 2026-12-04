import * as UIKit from 'UIKit';

/**
 * A set of methods that makes the iOS interface environment available to your app.
 */
export interface UITraitEnvironment<UITraitEnvironment> extends NSObjectProtocol{
    /**
     * The traits, such as the size class and scale factor, that describe the current environment of the object. 
     */
    traitCollection: UIKit.UITraitCollection
    /**
     * Called when the iOS interface environment changes.
     * @paramLabel _
     */
    traitCollectionDidChange<UITraitEnvironment>(param1: UIKit.UITraitCollection): void;
}