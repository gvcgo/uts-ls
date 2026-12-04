import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface NavigationSplitViewStyle<Self.Body>{
    /**
     * @paramLabel configuration
     */
    makeBody<NavigationSplitViewStyle>(configuration: SwiftUI.NavigationSplitViewStyleConfiguration): Self.Body;
}

export namespace NavigationSplitViewStyle{
    export var prominentDetail: SwiftUI.ProminentDetailNavigationSplitViewStyle
    export var automatic: SwiftUI.AutomaticNavigationSplitViewStyle
    export var balanced: SwiftUI.BalancedNavigationSplitViewStyle
}