export * from "./LightingModel"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';

/**
 * A set of shading attributes that define the appearance of a geometry's surface when rendered.
 */
export class SCNMaterial extends ObjectiveC.NSObject{
    /**
     * A name associated with the material.
     */
    name: Swift.String
    /**
     * An object that manages the material’s diffuse response to lighting.
     */
    diffuse: SceneKit.SCNMaterialProperty
    /**
     * An object that manages the material’s response to ambient lighting.
     */
    ambient: SceneKit.SCNMaterialProperty
    /**
     * An object that manages the material’s specular response to lighting.
     */
    specular: SceneKit.SCNMaterialProperty
    /**
     * An object that defines the color emitted by each point on a surface.
     */
    emission: SceneKit.SCNMaterialProperty
    /**
     * An object that determines the opacity of each point in a material.
     */
    transparent: SceneKit.SCNMaterialProperty
    /**
     * An object that defines the reflected color for each point on a surface.
     */
    reflective: SceneKit.SCNMaterialProperty
    /**
     * An object that provides color values that are multiplied with pixels in a material after all other shading is complete.
     */
    multiply: SceneKit.SCNMaterialProperty
    /**
     * An object that defines the nominal orientation of the surface at each point for use in lighting.
     */
    normal: SceneKit.SCNMaterialProperty
    displacement: SceneKit.SCNMaterialProperty
    /**
     * An object that provides color values to be multiplied with the ambient light affecting the material.
     */
    ambientOcclusion: SceneKit.SCNMaterialProperty
    /**
     * An object that provides color values representing the global illumination of the surface.
     */
    selfIllumination: SceneKit.SCNMaterialProperty
    /**
     * An object that provides color values to determine how metallic the material’s surface appears.
     */
    metalness: SceneKit.SCNMaterialProperty
    /**
     * An object that provides color values to determine the apparent smoothness of the surface.
     */
    roughness: SceneKit.SCNMaterialProperty
    clearCoat: SceneKit.SCNMaterialProperty
    clearCoatRoughness: SceneKit.SCNMaterialProperty
    clearCoatNormal: SceneKit.SCNMaterialProperty
    /**
     * The sharpness of specular highlights. Animatable.
     */
    shininess: CoreGraphics.CGFloat
    /**
     * The uniform transparency of the material. Animatable.
     */
    transparency: CoreGraphics.CGFloat
    /**
     * The lighting formula that SceneKit uses to render the material.
     */
    lightingModel: SceneKit.SCNMaterial.LightingModel
    /**
     * A Boolean value that determines whether SceneKit performs lighting calculations per vertex or per pixel. Animatable.
     */
    isLitPerPixel: Swift.Bool
    /**
     * A Boolean value that determines whether SceneKit renders both front and back faces of a surface.
     */
    isDoubleSided: Swift.Bool
    fillMode: SceneKit.SCNFillMode
    /**
     * The mode determining which faces of a surface SceneKit renders. Animatable.
     */
    cullMode: SceneKit.SCNCullMode
    /**
     * The mode SceneKit uses to calculate transparency for the material.
     */
    transparencyMode: SceneKit.SCNTransparencyMode
    /**
     * A Boolean value that determines whether the material responds identically to both ambient and diffuse lighting. Animatable.
     */
    locksAmbientWithDiffuse: Swift.Bool
    /**
     * A Boolean value that determines whether SceneKit produces depth information when rendering the material.
     */
    writesToDepthBuffer: Swift.Bool
    colorBufferWriteMask: SceneKit.SCNColorMask
    /**
     * A Boolean value that determines whether SceneKit uses depth information when rendering the material.
     */
    readsFromDepthBuffer: Swift.Bool
    /**
     * A factor affecting the material’s reflectivity. Animatable.
     */
    fresnelExponent: CoreGraphics.CGFloat
    /**
     * The mode that determines how pixel colors rendered using this material blend with other pixel colors in the rendering target.
     */
    blendMode: SceneKit.SCNBlendMode
    constructor();
}