export namespace Stream{
    /**
     * The type declared for the constants listed in 
.
     */
    export enum Status{
        notOpen,
        opening,
        open,
        reading,
        writing,
        atEnd,
        closed,
        error,
    }
}