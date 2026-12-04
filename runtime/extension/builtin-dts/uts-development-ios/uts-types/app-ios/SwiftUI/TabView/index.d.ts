import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class TabView<SelectionValue, Content>{
    /**
     * @paramLabel selection
     * @paramLabel content
     */
    constructor<SelectionValue, Content>(selection: SwiftUI.Binding<SelectionValue>, content: (param0: void)=> Content);
    body: some
    /**
     * @paramLabel content
     */
    constructor<SelectionValue = Swift.Int, Content>(content: (param0: void)=> Content);
}