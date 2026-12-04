import * as SwiftUI from 'SwiftUI';

export interface PickerStyle{
    /**
     * A picker style that presents the options as a group of radio buttons.
     */
    /**
     * A 
 where each option is displayed inline with other views
 
in the current container.
     */
    /**
     * A picker style that presents the options in a scrollable wheel that
 
shows the selected option and a few neighboring options.
     */
    /**
     * The default picker style, based on the picker’s context.
     */
    /**
     * A picker style that presents the options as a menu when the user presses a
 
button, or as a submenu when nested within a larger menu.
     */
}

export namespace PickerStyle{
    export var navigationLink: SwiftUI.NavigationLinkPickerStyle
    export var segmented: SwiftUI.SegmentedPickerStyle
    export var inline: SwiftUI.InlinePickerStyle
    export var wheel: SwiftUI.WheelPickerStyle
    export var automatic: SwiftUI.DefaultPickerStyle
    export var menu: SwiftUI.MenuPickerStyle
}