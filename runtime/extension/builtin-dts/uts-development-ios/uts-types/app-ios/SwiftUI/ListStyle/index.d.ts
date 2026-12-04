import * as SwiftUI from 'SwiftUI';

export interface ListStyle{
}

export namespace ListStyle{
    export var automatic: SwiftUI.DefaultListStyle
    export var sidebar: SwiftUI.SidebarListStyle
    export var insetGrouped: SwiftUI.InsetGroupedListStyle
    export var grouped: SwiftUI.GroupedListStyle
    export var inset: SwiftUI.InsetListStyle
    export var plain: SwiftUI.PlainListStyle
}