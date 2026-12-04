export * from "./NavigationBarDrawerDisplayMode"

import * as SwiftUI from 'SwiftUI';

/**
 * A structure that defines the placement of a search field in a view
 
hierarchy.
 */
export class SearchFieldPlacement{
    /**
     * The search field is placed automatically depending on the platform.
     */
    static automatic: SwiftUI.SearchFieldPlacement
    /**
     * The search field is placed in the toolbar.
     */
    static toolbar: SwiftUI.SearchFieldPlacement
    /**
     * The search field is placed in the sidebar of a navigation view.
     */
    static sidebar: SwiftUI.SearchFieldPlacement
    /**
     * The search field is placed in an drawer of the navigation bar.
     */
    static navigationBarDrawer: SwiftUI.SearchFieldPlacement
    /**
     * The search field is placed in an drawer of the navigation bar.
     * @paramLabel displayMode
     */
    static navigationBarDrawer(displayMode: SwiftUI.SearchFieldPlacement.NavigationBarDrawerDisplayMode): SwiftUI.SearchFieldPlacement;
}