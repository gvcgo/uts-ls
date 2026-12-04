import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A light source described in terms of the variations in color and intensity of its illumination in all directions.
 */
export class MDLLightProbe extends ModelIO.MDLLight{
    /**
     * Creates a light probe representing the shading environment at a specific point in a scene.
     * @paramLabel reflectiveTexture
     * @paramLabel irradianceTexture
     */
    constructor(reflectiveTexture: ModelIO.MDLTexture, irradianceTexture: ModelIO.MDLTexture);
    /**
     * Generates spherical harmonics information based on the light probe’s irradiance texture.
     * @paramLabel fromIrradiance
     */
    generateSphericalHarmonics(fromIrradiance: Swift.Int): void;
    /**
     * A cube map texture that contains a rendering of a scene as seen from the light probe’s position.
     */
    reflectiveTexture: ModelIO.MDLTexture
    /**
     * A cube map texture that contains samples of the total light arriving at the light probe’s position from every direction.
     */
    irradianceTexture: ModelIO.MDLTexture
    /**
     * The number of levels of spherical harmonics information in the light probe.
     */
    sphericalHarmonicsLevel: Swift.Int
    /**
     * Data containing the spherical harmonics coefficients for the light.
     */
    sphericalHarmonicsCoefficients: Foundation.Data
    /**
     * Creates a light probe representing the shading environment at a specific point in a scene.
     */
    constructor();
    /**
     * Creates a light probe representing the shading environment at a specific point in a scene.
     * @paramLabel textureSize
     * @paramLabel forLocation
     * @paramLabel lightsToConsider
     * @paramLabel objectsToConsider
     * @paramLabel reflectiveCubemap
     * @paramLabel irradianceCubemap
     */
    constructor(textureSize: Swift.Int, forLocation: ModelIO.MDLTransform, lightsToConsider: ModelIO.MDLLight[], objectsToConsider: ModelIO.MDLObject[], reflectiveCubemap: ModelIO.MDLTexture, irradianceCubemap: ModelIO.MDLTexture);
}