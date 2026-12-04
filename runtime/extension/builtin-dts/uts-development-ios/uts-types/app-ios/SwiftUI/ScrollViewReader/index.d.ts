import * as SwiftUI from 'SwiftUI';

export class ScrollViewReader<Content>{
    content: (param0: (SwiftUI.ScrollViewProxy))=> Content
    /**
     * @paramLabel content
     */
    constructor<Content>(content: (param0: (SwiftUI.ScrollViewProxy))=> Content);
    body: some
}