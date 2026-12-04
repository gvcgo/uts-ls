import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The requirements for a content view that you create using a configuration.
 */
export interface UIContentView<UIContentView> extends NSObjectProtocol{
    /**
     * The current configuration of the view. 
     */
    configuration: UIKit.UIContentConfiguration
    /**
     * Determines whether the view is compatible with the provided configuration.
     * @paramLabel _
     */
    supports<UIContentView>(param1: UIKit.UIContentConfiguration): Swift.Bool;
    /**
     * Determines whether the view is compatible with the provided configuration.
     * @paramLabel _
     */
    supports<UIContentView>(param1: UIKit.UIContentConfiguration): Swift.Bool;
}