import * as SwiftUI from 'SwiftUI';

export namespace Text{
    export namespace LineStyle{
        /**
         * The pattern, that the line has.
         */
        export class Pattern{
            /**
             * Draw a solid line.
             */
            static solid: SwiftUI.Text.LineStyle.Pattern
            /**
             * Draw a line of dots.
             */
            static dot: SwiftUI.Text.LineStyle.Pattern
            /**
             * Draw a line of dashes.
             */
            static dash: SwiftUI.Text.LineStyle.Pattern
            static dashDot: SwiftUI.Text.LineStyle.Pattern
            /**
             * Draw a line of alternating dashes and two dots.
             */
            static dashDotDot: SwiftUI.Text.LineStyle.Pattern
        }
    }
}