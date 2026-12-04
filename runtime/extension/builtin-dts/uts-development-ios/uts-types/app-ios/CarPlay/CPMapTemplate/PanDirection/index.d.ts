import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

export namespace CPMapTemplate{
    /**
     * The directions a user can pan (or move) a map displayed on the CarPlay screen.
     */
    export class PanDirection{
        /**
         * Initializes a pan direction using the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        rawValue: Swift.Int
        /**
         * The user panned the map to the left.
         */
        static left: CarPlay.CPMapTemplate.PanDirection
        /**
         * The user panned the map to the right.
         */
        static right: CarPlay.CPMapTemplate.PanDirection
        /**
         * The user panned the map upward.
         */
        static up: CarPlay.CPMapTemplate.PanDirection
        /**
         * The user panned the map downward.
         */
        static down: CarPlay.CPMapTemplate.PanDirection
    }
}