import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNView{
    /**
     * Dictionary keys specifying initialization options, used when initializing a SceneKit view.
     */
    export class Option{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The rendering API to use for rendering the view (for example, Metal or OpenGL).
         */
        static preferredRenderingAPI: SceneKit.SCNView.Option
        /**
         * The device to use for Metal rendering.
         */
        static preferredDevice: SceneKit.SCNView.Option
        /**
         * An option for whether to select low-power-usage devices for Metal rendering.
         */
        static preferLowPowerDevice: SceneKit.SCNView.Option
    }
}