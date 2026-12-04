export namespace NSURLRequest{
    /**
     * Constants that specify how a request uses network resources.
     */
    export enum NetworkServiceType{
        default,
        voip,
        video,
        background,
        voice,
        responsiveData,
        avStreaming,
        responsiveAV,
        callSignaling,
    }
}