import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface UIViewControllerRepresentable<UIViewControllerRepresentable, Self.UIViewControllerType> extends View{
    /**
     * @paramLabel context
     */
    makeUIViewController<UIViewControllerRepresentable>(context: SwiftUI.UIViewControllerRepresentableContext<UIViewControllerRepresentable>): Self.UIViewControllerType;
    /**
     * @paramLabel _
     * @paramLabel context
     */
    updateUIViewController<UIViewControllerRepresentable>(param1: Self.UIViewControllerType, context: SwiftUI.UIViewControllerRepresentableContext<UIViewControllerRepresentable>): void;
    /**
     * @paramLabel _
     * @paramLabel coordinator
     */
    makeCoordinator<UIViewControllerRepresentable>(): Self.Coordinator;
    /**
     * @paramLabel _
     * @paramLabel uiViewController
     * @paramLabel context
     */
    sizeThatFits<UIViewControllerRepresentable>(param1: SwiftUI.ProposedViewSize, uiViewController: Self.UIViewControllerType, context: SwiftUI.UIViewControllerRepresentableContext<UIViewControllerRepresentable>): CoreFoundation.CGSize;
    makeCoordinator<UIViewControllerRepresentable>(): Self.Coordinator;
    /**
     * @paramLabel _
     * @paramLabel uiViewController
     * @paramLabel context
     */
    sizeThatFits<UIViewControllerRepresentable>(param1: SwiftUI.ProposedViewSize, uiViewController: Self.UIViewControllerType, context: SwiftUI.UIViewControllerRepresentableContext<UIViewControllerRepresentable>): CoreFoundation.CGSize;
    /**
     * @paramLabel _
     * @paramLabel coordinator
     */
    body: Swift.Never
}

export namespace UIViewControllerRepresentable{
    export function dismantleUIViewController<UIViewControllerRepresentable>(param1: Self.UIViewControllerType, coordinator: Self.Coordinator): void;
    export function dismantleUIViewController<UIViewControllerRepresentable>(param1: Self.UIViewControllerType, coordinator: Self.Coordinator): void;
}