import * as SwiftUI from 'SwiftUI';

export interface IndexViewStyle<Self._Body>{
    /**
     * An index view style that places a page index view over its content.
     */
    /**
     * An index view style that places a page index view over its content.
     * @paramLabel backgroundDisplayMode
     */
}

export namespace IndexViewStyle{
    export var page: SwiftUI.PageIndexViewStyle
    export function page<IndexViewStyle = SwiftUI.PageIndexViewStyle>(backgroundDisplayMode: SwiftUI.PageIndexViewStyle.BackgroundDisplayMode): SwiftUI.PageIndexViewStyle;
}