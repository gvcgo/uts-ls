import * as UIKit from 'UIKit';

/**
 * The requirements for an object that encapsulates a view’s state.
 */
export interface UIConfigurationState{
    /**
     * Creates a view configuration state with the specified trait collection.
     * @paramLabel traitCollection
     */
    constructor<UIConfigurationState>(traitCollection: UIKit.UITraitCollection);
    /**
     * The traits that describe the current layout environment of the view, such as the user interface style and layout direction.
     */
    traitCollection: UIKit.UITraitCollection
}