import * as SwiftUI from 'SwiftUI';

/**
 * A view that overlays its subviews, aligning them in both axes.
 */
export class ZStack<Content>{
    /**
     * Creates an instance with the given alignment.
     * @paramLabel alignment
     * @paramLabel content
     */
    constructor<Content>(alignment: SwiftUI.Alignment, content: (param0: void)=> Content);
}