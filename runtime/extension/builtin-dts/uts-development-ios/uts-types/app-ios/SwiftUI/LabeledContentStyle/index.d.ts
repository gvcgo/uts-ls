import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface LabeledContentStyle<Self.Body>{
    /**
     * @paramLabel configuration
     */
    makeBody<LabeledContentStyle>(configuration: SwiftUI.LabeledContentStyleConfiguration): Self.Body;
}

export namespace LabeledContentStyle{
    export var automatic: SwiftUI.AutomaticLabeledContentStyle
}