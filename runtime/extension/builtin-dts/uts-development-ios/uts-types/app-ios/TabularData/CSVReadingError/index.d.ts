/**
 * A CSV reading error.
 */
export enum CSVReadingError{
    badEncoding,
    unsupportedEncoding,
    misplacedQuote,
    wrongNumberOfColumns,
    failedToParse,
    missingColumn,
    outOfBounds,
}