import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export class UIHostingConfiguration<Content, Background>{
    /**
     * @paramLabel content
     */
    background<Content, Background, B>(content: (param0: void)=> B): SwiftUI.UIHostingConfiguration<Content, B>;
    /**
     * @paramLabel _
     */
    background<Content, Background, S>(param1: S): SwiftUI.UIHostingConfiguration<Content, SwiftUI._UIHostingConfigurationBackgroundView>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    margins<Content, Background>(param1: SwiftUI.Edge.Set, param2: CoreGraphics.CGFloat): SwiftUI.UIHostingConfiguration<Content, Background>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    margins<Content, Background>(param1: SwiftUI.Edge.Set, param2: SwiftUI.EdgeInsets): SwiftUI.UIHostingConfiguration<Content, Background>;
    /**
     * @paramLabel width
     * @paramLabel height
     */
    minSize<Content, Background>(width: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat): SwiftUI.UIHostingConfiguration<Content, Background>;
    minSize<Content, Background>(): SwiftUI.UIHostingConfiguration<Content, Background>;
    makeContentView<Content, Background>(): UIKit.UIView;
    /**
     * @paramLabel for
     */
    updated<Content, Background>(_for: UIKit.UIConfigurationState): SwiftUI.UIHostingConfiguration<Content, Background>;
    /**
     * @paramLabel content
     */
    constructor<Content, Background = SwiftUI.EmptyView>(content: (param0: void)=> Content);
}