export * from "./Style"
export * from "./Icon"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A specialized view for receiving search-related information from the user.
 */
export class UISearchBar extends UIKit.UIView{
    /**
     * Creates a search bar with a specified frame.
     */
    constructor();
    /**
     * Creates a search bar with a specified frame.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a search bar with a specified frame.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * A bar style that specifies the search bar’s appearance.
     */
    barStyle: UIKit.UIBarStyle
    /**
     * The search bar’s delegate object.
     */
    delegate: UIKit.UISearchBarDelegate
    /**
     * The current or starting search text.
     */
    text: Swift.String
    /**
     * A single line of text displayed at the top of the search bar.
     */
    prompt: Swift.String
    /**
     * The string to display when there’s no other text in the text field.
     */
    placeholder: Swift.String
    /**
     * A Boolean value indicating whether the bookmark button is displayed.
     */
    showsBookmarkButton: Swift.Bool
    /**
     * The text field that the user enters a search query into.
     */
    searchTextField: UIKit.UISearchTextField
    /**
     * A Boolean value indicating whether the cancel button is displayed.
     */
    showsCancelButton: Swift.Bool
    /**
     * A Boolean value indicating whether the search results button is displayed.
     */
    showsSearchResultsButton: Swift.Bool
    /**
     * A Boolean value indicating whether the search results button is selected.
     */
    isSearchResultsButtonSelected: Swift.Bool
    /**
     * Sets the display state of the cancel button optionally with animation.
     * @paramLabel _
     * @paramLabel animated
     */
    setShowsCancelButton(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * The input assistant to use for configuring the keyboard’s shortcuts bar.
     */
    inputAssistantItem: UIKit.UITextInputAssistantItem
    /**
     * The tint color to apply to key elements in the search bar.
     */
    tintColor: UIKit.UIColor
    /**
     * The tint color to apply to the search bar background.
     */
    barTintColor: UIKit.UIColor
    /**
     * A search bar style that specifies the search bar’s appearance.
     */
    searchBarStyle: UIKit.UISearchBar.Style
    /**
     * A Boolean value that indicates whether the search bar is translucent (
) or not (
).
     */
    isTranslucent: Swift.Bool
    /**
     * An array of strings indicating the titles of the scope buttons.
     */
    scopeButtonTitles: Swift.String[]
    /**
     * The index of the selected scope button.
     */
    selectedScopeButtonIndex: Swift.Int
    /**
     * Specifies whether the scope bar is displayed.
     */
    showsScopeBar: Swift.Bool
    /**
     * Specifies whether the scope bar is displayed, optionally using an animation.
     * @paramLabel _
     * @paramLabel animated
     */
    setShowsScope(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * A custom input accessory view for the keyboard of the search bar.
     */
    inputAccessoryView: UIKit.UIView
    /**
     * The background image for the search bar.
     */
    backgroundImage: UIKit.UIImage
    /**
     * The background image for the scope bar.
     */
    scopeBarBackgroundImage: UIKit.UIImage
    /**
     * Sets the image to use for the background in a given position and with given metrics.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel barMetrics
     */
    setBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIBarPosition, barMetrics: UIKit.UIBarMetrics): void;
    /**
     * Returns the image used for the background in a given position and with given metrics.
     * @paramLabel for
     * @paramLabel barMetrics
     */
    backgroundImage(_for: UIKit.UIBarPosition, barMetrics: UIKit.UIBarMetrics): UIKit.UIImage;
    /**
     * Sets the search text field image for a given state.
     * @paramLabel _
     * @paramLabel for
     */
    setSearchFieldBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Returns the search text field image for a given state.
     * @paramLabel for
     */
    searchFieldBackgroundImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Sets the image for a given search bar icon type and control state.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel state
     */
    setImage(param1: UIKit.UIImage, _for: UIKit.UISearchBar.Icon, state: UIKit.UIControl.State): void;
    /**
     * Returns the image for a given search bar icon type and control state.
     * @paramLabel for
     * @paramLabel state
     */
    image(_for: UIKit.UISearchBar.Icon, state: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Sets the background image for the scope bar button in a given state.
     * @paramLabel _
     * @paramLabel for
     */
    setScopeBarButtonBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Returns the background image for the scope bar button in a given state.
     * @paramLabel for
     */
    scopeBarButtonBackgroundImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Sets the divider image to use for a given combination of left and right segment states.
     * @paramLabel _
     * @paramLabel forLeftSegmentState
     * @paramLabel rightSegmentState
     */
    setScopeBarButtonDividerImage(param1: UIKit.UIImage, forLeftSegmentState: UIKit.UIControl.State, rightSegmentState: UIKit.UIControl.State): void;
    /**
     * Returns the divider image to use for a given combination of left and right segment states.
     * @paramLabel forLeftSegmentState
     * @paramLabel rightSegmentState
     */
    scopeBarButtonDividerImage(forLeftSegmentState: UIKit.UIControl.State, rightSegmentState: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Sets the text attributes for the search bar’ button’s title string for a given state.
     * @paramLabel _
     * @paramLabel for
     */
    setScopeBarButtonTitleTextAttributes(param1: , _for: UIKit.UIControl.State): void;
    /**
     * Returns the text attributes for the search bar’s button’s title string for a given state.
     * @paramLabel for
     */
    scopeBarButtonTitleTextAttributes(_for: UIKit.UIControl.State): ;
    /**
     * The offset of the search text field background in the search bar.
     */
    searchFieldBackgroundPositionAdjustment: UIKit.UIOffset
    /**
     * The offset of the text within the search text field background.
     */
    searchTextPositionAdjustment: UIKit.UIOffset
    /**
     * Returns the position adjustment for a given icon.
     * @paramLabel _
     * @paramLabel for
     */
    setPositionAdjustment(param1: UIKit.UIOffset, _for: UIKit.UISearchBar.Icon): void;
    /**
     * Returns the position adjustment for a given icon.
     * @paramLabel for
     */
    positionAdjustment(_for: UIKit.UISearchBar.Icon): UIKit.UIOffset;
}