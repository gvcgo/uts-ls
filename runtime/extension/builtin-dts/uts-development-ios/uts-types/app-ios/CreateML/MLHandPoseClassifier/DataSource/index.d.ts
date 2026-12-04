export namespace MLHandPoseClassifier{
    /**
     * A hand pose classifier dataset that contains annotated images or hand
 
joint location data.
     */
    export enum DataSource{
        directoryWithImagesAndAnnotation,
        labeledDirectories,
        labeledFiles,
        labeledKeypointsData,
        labeledImageData,
        labeledKeypointsDataFrame,
        labeledImageDataFrame,
    }
}