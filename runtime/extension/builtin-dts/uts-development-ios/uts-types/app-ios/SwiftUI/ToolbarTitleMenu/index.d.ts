import * as SwiftUI from 'SwiftUI';

export class ToolbarTitleMenu<Content>{
    constructor<Content = SwiftUI.EmptyView>();
    /**
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
}