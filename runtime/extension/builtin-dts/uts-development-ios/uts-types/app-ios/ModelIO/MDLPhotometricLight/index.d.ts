import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as ModelIO from 'ModelIO';

/**
 * A light source whose shape, direction, and intensity of illumination are determined by a photometric profile.
 */
export class MDLPhotometricLight extends ModelIO.MDLPhysicallyPlausibleLight{
    /**
     * Initializes a light from photometry data in the file at the specified URL.
     * @paramLabel iesProfile
     */
    constructor(iesProfile: Foundation.URL);
    /**
     * Generates spherical harmonics information based on the light’s photometry data.
     * @paramLabel fromLight
     */
    generateSphericalHarmonics(fromLight: Swift.Int): void;
    /**
     * Generates a cube map texture from the light’s photometry data.
     * @paramLabel fromLight
     */
    generateCubemap(fromLight: Swift.Int): void;
    /**
     * @paramLabel _
     */
    generateTexture(param1: Swift.Int): ModelIO.MDLTexture;
    /**
     * A cube map texture describing the light’s intensity in all directions.
     */
    lightCubeMap: ModelIO.MDLTexture
    /**
     * The number of levels of generated spherical harmonics information.
     */
    sphericalHarmonicsLevel: Swift.Int
    /**
     * Data containing spherical harmonics coefficients that describe the light’s intensity in all directions.
     */
    sphericalHarmonicsCoefficients: Foundation.Data
    /**
     * Initializes a light from photometry data in the file at the specified URL.
     */
    constructor();
}