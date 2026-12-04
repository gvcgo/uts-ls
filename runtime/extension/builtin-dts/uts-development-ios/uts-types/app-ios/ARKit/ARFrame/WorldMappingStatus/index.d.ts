export namespace ARFrame{
    /**
     * Possible values describing how thoroughly ARKit has mapped the the area visible in a given frame.
     */
    export enum WorldMappingStatus{
        notAvailable,
        limited,
        extending,
        mapped,
    }
}