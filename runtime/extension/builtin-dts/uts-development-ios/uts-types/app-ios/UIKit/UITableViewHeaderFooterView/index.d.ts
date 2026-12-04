import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A reusable view that you place at the top or bottom of a table section to display additional information for that section.
 */
export class UITableViewHeaderFooterView extends UIKit.UIView{
    /**
     * Creates a header-footer view from data in an unarchiver.
     * @paramLabel reuseIdentifier
     */
    constructor(reuseIdentifier: Swift.String);
    /**
     * Creates a header-footer view from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Informs the view to update its configuration for its current state.
     */
    setNeedsUpdateConfiguration(): void;
    /**
     * A Boolean value that determines whether the view automatically updates its content configuration when its state changes.
     */
    automaticallyUpdatesContentConfiguration: Swift.Bool
    /**
     * The content view of the header or footer.
     */
    contentView: UIKit.UIView
    /**
     * A primary text label for the view.
     */
    textLabel: UIKit.UILabel
    /**
     * A detail text label for the view.
     */
    detailTextLabel: UIKit.UILabel
    /**
     * A Boolean value that determines whether the view automatically updates its background configuration when its state changes.
     */
    automaticallyUpdatesBackgroundConfiguration: Swift.Bool
    /**
     * The background view of the header or footer.
     */
    backgroundView: UIKit.UIView
    /**
     * A string used to identify a reusable header or footer.
     */
    reuseIdentifier: Swift.String
    /**
     * Prepares a reusable header or footer view for reuse by the table.
     */
    prepareForReuse(): void;
    /**
     * Creates a header-footer view from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a header-footer view from data in an unarchiver.
     */
    constructor();
    /**
     * The current content configuration of the view.
     */
    contentConfiguration: UIKit.UIContentConfiguration
    /**
     * Retrieves a default list content configuration for the view’s style.
     */
    defaultContentConfiguration(): UIKit.UIListContentConfiguration;
    /**
     * The current background configuration of the view.
     */
    backgroundConfiguration: UIKit.UIBackgroundConfiguration
    /**
     * Retrieves a background configuration with system default values.
     */
    defaultBackgroundConfiguration(): UIKit.UIBackgroundConfiguration;
    /**
     * The current configuration state of the view.
     */
    configurationState: UIKit.UIViewConfigurationState
    /**
     * Updates the view’s configuration using the current state.
     * @paramLabel using
     */
    updateConfiguration(using: UIKit.UIViewConfigurationState): void;
    /**
     * A block for handling updates to the view’s configuration using the current state.
     */
    configurationUpdateHandler: (param0: [UIKit.UITableViewHeaderFooterView, UIKit.UIViewConfigurationState])=> void
}