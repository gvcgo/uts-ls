import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * The corner voxel indices defining a solid rectangular volume of voxels. Used by the 
 property and 
 method.
 */
export class MDLVoxelIndexExtent{
    constructor();
    /**
     * @paramLabel minimumExtent
     * @paramLabel maximumExtent
     */
    constructor(minimumExtent: Swift.SIMD4<Swift.Int32>, maximumExtent: Swift.SIMD4<Swift.Int32>);
}