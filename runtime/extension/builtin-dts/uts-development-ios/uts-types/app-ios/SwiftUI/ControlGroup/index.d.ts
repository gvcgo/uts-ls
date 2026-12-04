import * as SwiftUI from 'SwiftUI';

export class ControlGroup<Content>{
    /**
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
    body: some
    /**
     * @paramLabel _
     */
    constructor<Content = SwiftUI.ControlGroupStyleConfiguration.Content>(param1: SwiftUI.ControlGroupStyleConfiguration);
    /**
     * @paramLabel content
     * @paramLabel label
     */
    constructor<Content = SwiftUI.LabeledControlGroupContent<C, C, L>(content: (param0: void)=> C, label: (param0: void)=> L);
}