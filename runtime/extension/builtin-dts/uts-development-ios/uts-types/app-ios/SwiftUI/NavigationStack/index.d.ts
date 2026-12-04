import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class NavigationStack<Data, Root>{
    /**
     * @paramLabel root
     */
    constructor<Data = SwiftUI.NavigationPath, Root>(root: (param0: void)=> Root);
    /**
     * @paramLabel path
     * @paramLabel root
     */
    constructor<Data = SwiftUI.NavigationPath, Root>(path: SwiftUI.Binding<SwiftUI.NavigationPath>, root: (param0: void)=> Root);
    /**
     * @paramLabel path
     * @paramLabel root
     */
    constructor<Data, Root, Data.Element>(path: SwiftUI.Binding<Data>, root: (param0: void)=> Root);
    body: some
}