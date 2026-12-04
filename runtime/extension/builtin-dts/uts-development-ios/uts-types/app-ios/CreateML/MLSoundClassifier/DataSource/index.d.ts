export namespace MLSoundClassifier{
    /**
     * A representation of a sound-classifier dataset located in the file
 
system or in a data table.
     */
    export enum DataSource{
        labeledDirectories,
        labeledFiles,
        filesByLabel,
        features,
        featuresDataFrame,
    }
}