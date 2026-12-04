import * as SwiftUI from 'SwiftUI';

export class ToolbarItemGroup<Content>{
    /**
     * @paramLabel placement
     * @paramLabel content
     */
    constructor<Content>(placement: SwiftUI.ToolbarItemPlacement, content: (param0: void)=> Content);
    /**
     * @paramLabel placement
     * @paramLabel content
     * @paramLabel label
     */
    constructor<Content = SwiftUI.LabeledToolbarItemGroupContent<C, C, L>(placement: SwiftUI.ToolbarItemPlacement, content: (param0: void)=> C, label: (param0: void)=> L);
}