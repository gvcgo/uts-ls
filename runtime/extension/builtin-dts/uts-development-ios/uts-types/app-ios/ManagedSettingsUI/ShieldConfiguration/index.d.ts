export * from "./Label"

import * as ManagedSettingsUI from 'ManagedSettingsUI';
import * as UIKit from 'UIKit';

export class ShieldConfiguration{
    backgroundBlurStyle: UIKit.UIBlurEffect.Style
    backgroundColor: UIKit.UIColor
    icon: UIKit.UIImage
    title: ManagedSettingsUI.ShieldConfiguration.Label
    subtitle: ManagedSettingsUI.ShieldConfiguration.Label
    primaryButtonLabel: ManagedSettingsUI.ShieldConfiguration.Label
    primaryButtonBackgroundColor: UIKit.UIColor
    secondaryButtonLabel: ManagedSettingsUI.ShieldConfiguration.Label
    /**
     * @paramLabel backgroundBlurStyle
     * @paramLabel backgroundColor
     * @paramLabel icon
     * @paramLabel title
     * @paramLabel subtitle
     * @paramLabel primaryButtonLabel
     * @paramLabel primaryButtonBackgroundColor
     * @paramLabel secondaryButtonLabel
     */
    constructor(backgroundBlurStyle: UIKit.UIBlurEffect.Style, backgroundColor: UIKit.UIColor, icon: UIKit.UIImage, title: ManagedSettingsUI.ShieldConfiguration.Label, subtitle: ManagedSettingsUI.ShieldConfiguration.Label, primaryButtonLabel: ManagedSettingsUI.ShieldConfiguration.Label, primaryButtonBackgroundColor: UIKit.UIColor, secondaryButtonLabel: ManagedSettingsUI.ShieldConfiguration.Label);
}