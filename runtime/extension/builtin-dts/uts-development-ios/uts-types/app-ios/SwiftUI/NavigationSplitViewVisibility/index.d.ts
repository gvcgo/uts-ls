import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class NavigationSplitViewVisibility{
    static detailOnly: SwiftUI.NavigationSplitViewVisibility
    static doubleColumn: SwiftUI.NavigationSplitViewVisibility
    static all: SwiftUI.NavigationSplitViewVisibility
    static automatic: SwiftUI.NavigationSplitViewVisibility
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}