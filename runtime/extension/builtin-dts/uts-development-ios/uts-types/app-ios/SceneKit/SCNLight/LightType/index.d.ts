import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNLight{
    /**
     * Constants specifying the general behavior of a light, used by the 
 property.
     */
    export class LightType{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A light that illuminates all objects in the scene from all directions.
         */
        static ambient: SceneKit.SCNLight.LightType
        /**
         * An omnidirectional light, also known as a 
. 
         */
        static omni: SceneKit.SCNLight.LightType
        /**
         * A light source with a uniform direction and constant intensity.
         */
        static directional: SceneKit.SCNLight.LightType
        /**
         * A light source that illuminates a cone-shaped area.
         */
        static spot: SceneKit.SCNLight.LightType
        /**
         * A light source whose shape, direction, and intensity of illumination is determined by a photometric profile.
         */
        static IES: SceneKit.SCNLight.LightType
        /**
         * A sample of the environment around a point in a scene to be used in environment-based lighting.
         */
        static probe: SceneKit.SCNLight.LightType
        static area: SceneKit.SCNLight.LightType
    }
}