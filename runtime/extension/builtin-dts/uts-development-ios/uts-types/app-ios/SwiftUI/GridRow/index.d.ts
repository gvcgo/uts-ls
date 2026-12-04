import * as SwiftUI from 'SwiftUI';

export class GridRow<Content>{
    /**
     * Creates a horizontal row of child views in a grid.
     * @paramLabel alignment
     * @paramLabel content
     */
    constructor<Content>(alignment: SwiftUI.VerticalAlignment, content: (param0: void)=> Content);
}