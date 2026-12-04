import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class ScrollView<Content>{
    content: Content
    axes: SwiftUI.Axis.Set
    showsIndicators: Swift.Bool
    /**
     * @paramLabel _
     * @paramLabel showsIndicators
     * @paramLabel content
     */
    constructor<Content>(param1: SwiftUI.Axis.Set, showsIndicators: Swift.Bool, content: (param0: void)=> Content);
    body: some
}