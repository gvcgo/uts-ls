import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export namespace Text{
    /**
     * A predefined style used to display a 
.
     */
    export class DateStyle{
        /**
         * A style displaying only the time component for a date.
         */
        static time: SwiftUI.Text.DateStyle
        /**
         * A style displaying a date.
         */
        static date: SwiftUI.Text.DateStyle
        /**
         * A style displaying a date as relative to now.
         */
        static relative: SwiftUI.Text.DateStyle
        /**
         * A style displaying a date as offset from now.
         */
        static offset: SwiftUI.Text.DateStyle
        /**
         * A style displaying a date as timer counting from now.
         */
        static timer: SwiftUI.Text.DateStyle
        /**
         * Encodes this value into the given encoder.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}