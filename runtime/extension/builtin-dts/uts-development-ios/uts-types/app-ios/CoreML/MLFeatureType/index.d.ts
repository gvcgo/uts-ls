/**
 * The possible types for feature values, input features, and output features.
 */
export enum MLFeatureType{
    invalid,
    int64,
    double,
    string,
    image,
    multiArray,
    dictionary,
    sequence,
}