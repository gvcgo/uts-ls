import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An interface that provides tooltip settings to an interaction.
 */
export interface UIToolTipInteractionDelegate<UIToolTipInteractionDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate for a tooltip configuration that describes the tooltip settings.
     * @paramLabel _
     * @paramLabel configurationAt
     */
    toolTipInteraction<UIToolTipInteractionDelegate>(param1: UIKit.UIToolTipInteraction, configurationAt: CoreFoundation.CGPoint): UIKit.UIToolTipConfiguration;
}