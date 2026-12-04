import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * Adopt this protocol to provide information for use in automatic placement of light probes around a scene.
 */
export interface MDLLightProbeIrradianceDataSource<MDLLightProbeIrradianceDataSource> extends NSObjectProtocol{
    /**
     * The bounding region of the scene to which light probes are being added.
     */
    boundingBox: ModelIO.MDLAxisAlignedBoundingBox
    /**
     * The number of levels of spherical harmonics information provided by the data source. 
     */
    sphericalHarmonicsLevel: Swift.Int
    /**
     * Asks the data source to provide spherical harmonics coefficients that describe lighting conditions in all directions from the specified point in a scene. 
     * @paramLabel atPosition
     */
    sphericalHarmonicsCoefficients<MDLLightProbeIrradianceDataSource>(atPosition: Swift.SIMD3<Swift.Float>): Foundation.Data;
}