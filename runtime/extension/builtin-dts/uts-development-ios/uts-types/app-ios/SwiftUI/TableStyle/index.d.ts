import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface TableStyle<Self.Body>{
    /**
     * @paramLabel configuration
     */
    makeBody<TableStyle>(configuration: SwiftUI.TableStyleConfiguration): Self.Body;
}

export namespace TableStyle{
    export var automatic: SwiftUI.AutomaticTableStyle
    export var inset: SwiftUI.InsetTableStyle
}