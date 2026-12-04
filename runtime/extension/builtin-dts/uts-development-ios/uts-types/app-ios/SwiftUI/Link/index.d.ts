import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';

/**
 * A control for navigating to a URL.
 */
export class Link<Label>{
    /**
     * Creates a control, consisting of a URL and a label, used to navigate
 
to the given URL.
     * @paramLabel destination
     * @paramLabel label
     */
    constructor<Label>(destination: Foundation.URL, label: (param0: void)=> Label);
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a control, consisting of a URL and a label, used to navigate
 
to the given URL.
     * @paramLabel _
     * @paramLabel destination
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, destination: Foundation.URL);
    /**
     * Creates a control, consisting of a URL and a label, used to navigate
 
to the given URL.
     * @paramLabel _
     * @paramLabel destination
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, destination: Foundation.URL);
}