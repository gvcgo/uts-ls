import * as SwiftUI from 'SwiftUI';

export class NavigationSplitView<Sidebar, Content, Detail>{
    /**
     * @paramLabel sidebar
     * @paramLabel content
     * @paramLabel detail
     */
    constructor<Sidebar, Content, Detail>(sidebar: (param0: void)=> Sidebar, content: (param0: void)=> Content, detail: (param0: void)=> Detail);
    /**
     * @paramLabel columnVisibility
     * @paramLabel sidebar
     * @paramLabel content
     * @paramLabel detail
     */
    constructor<Sidebar, Content, Detail>(columnVisibility: SwiftUI.Binding<SwiftUI.NavigationSplitViewVisibility>, sidebar: (param0: void)=> Sidebar, content: (param0: void)=> Content, detail: (param0: void)=> Detail);
    /**
     * @paramLabel sidebar
     * @paramLabel detail
     */
    constructor<Sidebar, Content = SwiftUI.EmptyView, Detail>(sidebar: (param0: void)=> Sidebar, detail: (param0: void)=> Detail);
    /**
     * @paramLabel columnVisibility
     * @paramLabel sidebar
     * @paramLabel detail
     */
    constructor<Sidebar, Content = SwiftUI.EmptyView, Detail>(columnVisibility: SwiftUI.Binding<SwiftUI.NavigationSplitViewVisibility>, sidebar: (param0: void)=> Sidebar, detail: (param0: void)=> Detail);
    body: some
}