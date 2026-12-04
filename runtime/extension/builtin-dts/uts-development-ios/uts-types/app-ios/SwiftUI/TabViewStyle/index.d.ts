import * as SwiftUI from 'SwiftUI';

export interface TabViewStyle{
    /**
     * @paramLabel indexDisplayMode
     */
}

export namespace TabViewStyle{
    export var page: SwiftUI.PageTabViewStyle
    export function page<TabViewStyle = SwiftUI.PageTabViewStyle>(indexDisplayMode: SwiftUI.PageTabViewStyle.IndexDisplayMode): SwiftUI.PageTabViewStyle;
    export var automatic: SwiftUI.DefaultTabViewStyle
}