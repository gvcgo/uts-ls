export namespace Data{
    /**
     * A deallocator you use to customize how the backing store is deallocated for data created with the no-copy initializer.
     */
    export enum Deallocator{
        virtualMemory,
        unmap,
        free,
        none,
        custom,
    }
}