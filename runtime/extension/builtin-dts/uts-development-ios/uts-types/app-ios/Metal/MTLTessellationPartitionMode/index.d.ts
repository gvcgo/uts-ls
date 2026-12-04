/**
 * Options for specifying the partitioning mode that the tessellator uses to derive the number and spacing of segments for subdividing a corresponding edge.
 */
export enum MTLTessellationPartitionMode{
    pow2,
    integer,
    fractionalOdd,
    fractionalEven,
}