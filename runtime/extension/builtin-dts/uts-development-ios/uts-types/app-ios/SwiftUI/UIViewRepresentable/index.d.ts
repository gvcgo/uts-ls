import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface UIViewRepresentable<UIViewRepresentable, Self.UIViewType> extends View{
    /**
     * @paramLabel context
     */
    makeUIView<UIViewRepresentable>(context: SwiftUI.UIViewRepresentableContext<UIViewRepresentable>): Self.UIViewType;
    /**
     * @paramLabel _
     * @paramLabel context
     */
    updateUIView<UIViewRepresentable>(param1: Self.UIViewType, context: SwiftUI.UIViewRepresentableContext<UIViewRepresentable>): void;
    /**
     * @paramLabel _
     * @paramLabel coordinator
     */
    makeCoordinator<UIViewRepresentable>(): Self.Coordinator;
    /**
     * @paramLabel _
     * @paramLabel uiView
     * @paramLabel context
     */
    sizeThatFits<UIViewRepresentable>(param1: SwiftUI.ProposedViewSize, uiView: Self.UIViewType, context: SwiftUI.UIViewRepresentableContext<UIViewRepresentable>): CoreFoundation.CGSize;
    makeCoordinator<UIViewRepresentable>(): Self.Coordinator;
    /**
     * @paramLabel _
     * @paramLabel coordinator
     */
    /**
     * @paramLabel _
     * @paramLabel uiView
     * @paramLabel context
     */
    sizeThatFits<UIViewRepresentable>(param1: SwiftUI.ProposedViewSize, uiView: Self.UIViewType, context: SwiftUI.UIViewRepresentableContext<UIViewRepresentable>): CoreFoundation.CGSize;
    body: Swift.Never
}

export namespace UIViewRepresentable{
    export function dismantleUIView<UIViewRepresentable>(param1: Self.UIViewType, coordinator: Self.Coordinator): void;
    export function dismantleUIView<UIViewRepresentable>(param1: Self.UIViewType, coordinator: Self.Coordinator): void;
}