import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A model of a 3D object's solid volume as a collection of 
, or cubic units.
 */
export class MDLVoxelArray extends ModelIO.MDLObject{
    /**
     * Initializes a voxel array with the specified voxel data.
     * @paramLabel asset
     * @paramLabel divisions
     * @paramLabel patchRadius
     */
    constructor(asset: ModelIO.MDLAsset, divisions: Swift.Int32, patchRadius: Swift.Float);
    /**
     * Initializes a voxel array with the specified voxel data.
     * @paramLabel data
     * @paramLabel boundingBox
     * @paramLabel voxelExtent
     */
    constructor(data: Foundation.Data, boundingBox: ModelIO.MDLAxisAlignedBoundingBox, voxelExtent: Swift.Float);
    /**
     * The number of voxels in the array.
     */
    count: Swift.Int
    /**
     * The indexes that define the corners of the three-dimensional voxel grid.
     */
    voxelIndexExtent: ModelIO.MDLVoxelIndexExtent
    /**
     * Returns a Boolean value indicating whether the voxel array contains voxel data for the specified index.
     * @paramLabel atIndex
     * @paramLabel allowAnyX
     * @paramLabel allowAnyY
     * @paramLabel allowAnyZ
     * @paramLabel allowAnyShell
     */
    voxelExists(atIndex: Swift.SIMD4<Swift.Int32>, allowAnyX: Swift.Bool, allowAnyY: Swift.Bool, allowAnyZ: Swift.Bool, allowAnyShell: Swift.Bool): Swift.Bool;
    /**
     * Returns a data object containing all voxels within the specified volume.
     * @paramLabel within
     */
    voxels(within: ModelIO.MDLVoxelIndexExtent): Foundation.Data;
    /**
     * Returns a data object containing all voxels within the voxel array.
     */
    voxelIndices(): Foundation.Data;
    /**
     * Sets voxel characteristics at the specified index in the array.
     * @paramLabel _
     */
    setVoxelAtIndex(param1: Swift.SIMD4<Swift.Int32>): void;
    /**
     * Sets voxel values in the array to model the volume of the specified mesh and creates the specified number of voxel shells.
     * @paramLabel _
     * @paramLabel divisions
     * @paramLabel patchRadius
     */
    setVoxelsFor(param1: ModelIO.MDLMesh, divisions: Swift.Int32, patchRadius: Swift.Float): void;
    /**
     * Extends the voxel array to also cover the volume of the specified voxel array.
     * @paramLabel with
     */
    union(_with: ModelIO.MDLVoxelArray): void;
    /**
     * Reduces the voxel array to cover only the volume within both it and another voxel array.
     * @paramLabel with
     */
    intersect(_with: ModelIO.MDLVoxelArray): void;
    /**
     * Reduces the voxel array to cover only the portion of its volume not covered by another voxel array.
     * @paramLabel with
     */
    difference(_with: ModelIO.MDLVoxelArray): void;
    /**
     * The extent of the voxel array’s volume in world coordinate space.
     */
    boundingBox: ModelIO.MDLAxisAlignedBoundingBox
    /**
     * Returns voxel information corresponding to the specified point in the world coordinate space of the asset from which the voxel array was created.
     * @paramLabel ofSpatialLocation
     */
    index(ofSpatialLocation: Swift.SIMD3<Swift.Float>): Swift.SIMD4<Swift.Int32>;
    /**
     * Returns the location of the specified voxel in world coordinate space.
     * @paramLabel ofIndex
     */
    spatialLocation(ofIndex: Swift.SIMD4<Swift.Int32>): Swift.SIMD3<Swift.Float>;
    /**
     * Returns the extent of the specified voxel’s volume in the world coordinate space of the asset from which the voxel array was created.
     * @paramLabel atIndex
     */
    voxelBoundingBox(atIndex: Swift.SIMD4<Swift.Int32>): ModelIO.MDLAxisAlignedBoundingBox;
    convertToSignedShellField(): void;
    isValidSignedShellField: Swift.Bool
    shellFieldInteriorThickness: Swift.Float
    shellFieldExteriorThickness: Swift.Float
    coarseMesh(): ModelIO.MDLMesh;
    /**
     * @paramLabel using
     */
    coarseMesh(using: ModelIO.MDLMeshBufferAllocator): ModelIO.MDLMesh;
    /**
     * Generates a closed polygon mesh around the volume of space the voxel array describes.
     * @paramLabel using
     */
    mesh(using: ModelIO.MDLMeshBufferAllocator): ModelIO.MDLMesh;
    /**
     * Initializes a voxel array with the specified voxel data.
     */
    constructor();
}