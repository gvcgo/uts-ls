export namespace UIBandSelectionInteraction{
    /**
     * Constants that indicate whether a band selection interaction object is inactive or currently tracking an interaction.
     */
    export enum State{
        possible,
        began,
        selecting,
        ended,
    }
}