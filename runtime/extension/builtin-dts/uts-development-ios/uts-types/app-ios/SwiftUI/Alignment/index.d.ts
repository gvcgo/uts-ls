import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class Alignment{
    horizontal: SwiftUI.HorizontalAlignment
    vertical: SwiftUI.VerticalAlignment
    /**
     * @paramLabel horizontal
     * @paramLabel vertical
     */
    constructor(horizontal: SwiftUI.HorizontalAlignment, vertical: SwiftUI.VerticalAlignment);
    static center: SwiftUI.Alignment
    static leading: SwiftUI.Alignment
    static trailing: SwiftUI.Alignment
    static top: SwiftUI.Alignment
    static bottom: SwiftUI.Alignment
    static topLeading: SwiftUI.Alignment
    static topTrailing: SwiftUI.Alignment
    static bottomLeading: SwiftUI.Alignment
    static bottomTrailing: SwiftUI.Alignment
    static centerFirstTextBaseline: SwiftUI.Alignment
    static centerLastTextBaseline: SwiftUI.Alignment
    static leadingFirstTextBaseline: SwiftUI.Alignment
    static leadingLastTextBaseline: SwiftUI.Alignment
    static trailingFirstTextBaseline: SwiftUI.Alignment
    static trailingLastTextBaseline: SwiftUI.Alignment
}