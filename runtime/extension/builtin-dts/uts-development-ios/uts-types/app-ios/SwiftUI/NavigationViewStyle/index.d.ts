import * as SwiftUI from 'SwiftUI';

export interface NavigationViewStyle<Self._Body, Self._Body2>{
}

export namespace NavigationViewStyle{
    export var columns: SwiftUI.ColumnNavigationViewStyle
    export var automatic: SwiftUI.DefaultNavigationViewStyle
    export var stack: SwiftUI.StackNavigationViewStyle
}