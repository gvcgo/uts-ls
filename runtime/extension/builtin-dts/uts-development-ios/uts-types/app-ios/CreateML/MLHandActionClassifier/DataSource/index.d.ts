export namespace MLHandActionClassifier{
    /**
     * A hand action classifier dataset that contains annotated videos or hand
 
joint location data.
     */
    export enum DataSource{
        directoryWithVideosAndAnnotation,
        labeledDirectories,
        labeledFiles,
        labeledKeypointsData,
        labeledVideoData,
        labeledKeypointsDataFrame,
        labeledVideoDataFrame,
    }
}