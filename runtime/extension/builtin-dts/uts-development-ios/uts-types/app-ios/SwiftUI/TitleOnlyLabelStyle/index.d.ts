import * as SwiftUI from 'SwiftUI';

/**
 * A label style that only displays the title of the label.
 */
export class TitleOnlyLabelStyle{
    /**
     * Creates a title-only label style.
     */
    constructor();
    /**
     * Creates a view that represents the body of a label.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.LabelStyleConfiguration): some;
}