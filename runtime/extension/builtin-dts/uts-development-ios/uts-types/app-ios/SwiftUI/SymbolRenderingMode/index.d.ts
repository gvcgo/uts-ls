import * as SwiftUI from 'SwiftUI';

/**
 * A symbol rendering mode.
 */
export class SymbolRenderingMode{
    /**
     * A mode that renders symbols as a single layer filled with the
 
foreground style.
     */
    static monochrome: SwiftUI.SymbolRenderingMode
    /**
     * A mode that renders symbols as multiple layers with their inherit
 
styles.
     */
    static multicolor: SwiftUI.SymbolRenderingMode
    /**
     * A mode that renders symbols as multiple layers, with different opacities
 
applied to the foreground style.
     */
    static hierarchical: SwiftUI.SymbolRenderingMode
    /**
     * A mode that renders symbols as multiple layers, with different styles
 
applied to the layers.
     */
    static palette: SwiftUI.SymbolRenderingMode
}