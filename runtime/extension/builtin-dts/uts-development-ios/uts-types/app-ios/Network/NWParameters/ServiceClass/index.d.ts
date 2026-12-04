export namespace NWParameters{
    /**
     * Levels of service quality that can be used with a connection.
     */
    export enum ServiceClass{
        bestEffort,
        background,
        interactiveVideo,
        interactiveVoice,
        responsiveData,
        signaling,
    }
}