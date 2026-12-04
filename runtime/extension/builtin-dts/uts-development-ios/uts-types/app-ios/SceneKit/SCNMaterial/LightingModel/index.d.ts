import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNMaterial{
    /**
     * Constants specifying the lighting and shading algorithm to use for rendering a material.
     */
    export class LightingModel{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * Shading that incorporates ambient, diffuse, and specular properties, where specular highlights are calculated using the Phong  formula.
         */
        static phong: SceneKit.SCNMaterial.LightingModel
        /**
         * Shading that incorporates ambient, diffuse, and specular properties, where specular highlights are calculated using the Blinn-Phong  formula.
         */
        static blinn: SceneKit.SCNMaterial.LightingModel
        /**
         * Shading that incorporates ambient and diffuse properties only.
         */
        static lambert: SceneKit.SCNMaterial.LightingModel
        /**
         * Uniform shading that incorporates ambient lighting only.
         */
        static constant: SceneKit.SCNMaterial.LightingModel
        /**
         * Shading based on a realistic abstraction of physical lights and materials.
         */
        static physicallyBased: SceneKit.SCNMaterial.LightingModel
        static shadowOnly: SceneKit.SCNMaterial.LightingModel
    }
}