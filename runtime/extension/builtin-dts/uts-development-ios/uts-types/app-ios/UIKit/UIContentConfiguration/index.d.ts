import * as UIKit from 'UIKit';

/**
 * The requirements for an object that provides the configuration for a content view.
 */
export interface UIContentConfiguration{
    /**
     * Creates a new instance of the content view using this configuration.
     */
    makeContentView<UIContentConfiguration>(): UIKit.UIView;
    /**
     * Generates a configuration for the specified state by applying the configuration’s default values for that state to any properties that you haven’t customized. 
     * @paramLabel for
     */
    updated<UIContentConfiguration>(_for: UIKit.UIConfigurationState): UIContentConfiguration;
}