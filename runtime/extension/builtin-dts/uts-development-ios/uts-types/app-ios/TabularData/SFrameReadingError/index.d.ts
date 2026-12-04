/**
 * An error when reading a Turi Create scalable data frame.
 */
export enum SFrameReadingError{
    missingArchive,
    badArchive,
    unsupportedArchive,
    unsupportedType,
    unsupportedLayout,
    badEncoding,
    missingColumn,
}