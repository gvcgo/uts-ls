import * as SwiftUI from 'SwiftUI';

/**
 * A label style that shows both the title and icon of the label using a
 
system-standard layout.
 */
export class TitleAndIconLabelStyle{
    /**
     * Creates a label style that shows both the title and icon of the label
 
using a system-standard layout.
     */
    constructor();
    /**
     * Creates a view that represents the body of a label.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.LabelStyleConfiguration): some;
}